"""Cameras on a TV with Home Assistant Cast.

A TV has no input and keeps no pins, so Home Assistant keeps one list of
cameras for it. A card on a phone or tablet sets the list and casts the
card's dashboard view to a Cast device; the card on the TV shows the list
and follows its changes. A Chromecast plays only one video at a time, so
one camera of the list is live and the TV shows the others as stills.
"""

from __future__ import annotations

from collections.abc import Callable
from typing import Any

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.storage import Store
from homeassistant.util.hass_dict import HassKey
import voluptuous as vol

from .const import DOMAIN

STORAGE_VERSION = 1
STORAGE_KEY = "camera_hub.cast"


def live_camera(cameras: list[str], live: str | None) -> str | None:
    """The live camera: `live` if it is in the list, else the first camera."""
    return live if live in cameras else next(iter(cameras), None)


class CastList:
    """The cameras the TV shows, the live one, and the Cast device."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self.cameras: list[str] = []
        self.live: str | None = None
        self.player: str | None = None
        self._listeners: list[Callable[[], None]] = []

    async def async_load(self) -> None:
        """Restore the list from the last run."""
        data = await self._store.async_load() or {}
        self.cameras = list(data.get("cameras", []))
        # Lists saved before 0.13 have no live camera.
        self.live = live_camera(self.cameras, data.get("live"))
        self.player = data.get("player")

    def as_dict(self) -> dict[str, Any]:
        """The list as the card reads it."""
        return {"cameras": self.cameras, "live": self.live, "player": self.player}

    @callback
    def async_set(self, cameras: list[str], live: str | None, player: str) -> None:
        """Replace the list and tell every subscribed card."""
        if live is not None and live not in cameras:
            raise HomeAssistantError(f"The live camera {live} is not in the list")
        self.cameras = cameras
        self.live = live_camera(cameras, live)
        self.player = player
        self._store.async_delay_save(self.as_dict, 1)
        for listener in list(self._listeners):
            listener()

    @callback
    def async_listen(self, listener: Callable[[], None]) -> Callable[[], None]:
        """Call `listener` after each change; returns the function that stops it."""
        self._listeners.append(listener)
        return lambda: self._listeners.remove(listener)


CAST_DATA: HassKey[CastList] = HassKey(f"{DOMAIN}_cast")


def cast_targets(hass: HomeAssistant) -> list[dict[str, str]]:
    """The Cast devices with a screen, for the card's Cast menu.

    The Cast integration gives audio devices and speaker groups the device
    class "speaker"; they cannot show a dashboard.
    """
    targets = []
    for entry in er.async_get(hass).entities.values():
        if entry.domain != "media_player" or entry.platform != "cast" or entry.disabled:
            continue
        if (entry.device_class or entry.original_device_class) == "speaker":
            continue
        state = hass.states.get(entry.entity_id)
        name = state.name if state else entry.name or entry.original_name or entry.entity_id
        targets.append({"entity_id": entry.entity_id, "name": name})
    return sorted(targets, key=lambda target: target["name"])


async def async_setup_cast(hass: HomeAssistant) -> None:
    """Load the list and register the websocket commands."""
    cast_list = CastList(hass)
    await cast_list.async_load()
    hass.data[CAST_DATA] = cast_list
    websocket_api.async_register_command(hass, ws_subscribe)
    websocket_api.async_register_command(hass, ws_start)
    websocket_api.async_register_command(hass, ws_update)
    websocket_api.async_register_command(hass, ws_stop)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/cast/subscribe"})
@callback
def ws_subscribe(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send the list now and after each change (the card on the TV)."""
    cast_list = hass.data[CAST_DATA]

    @callback
    def send() -> None:
        connection.send_message(websocket_api.event_message(msg["id"], cast_list.as_dict()))

    connection.subscriptions[msg["id"]] = cast_list.async_listen(send)
    connection.send_result(msg["id"])
    send()


def _check_target(hass: HomeAssistant, entity_id: str) -> None:
    if entity_id not in {target["entity_id"] for target in cast_targets(hass)}:
        raise HomeAssistantError(f"{entity_id} is not a Cast device")


LIST_SCHEMA = {
    vol.Required("entity_id"): str,
    vol.Required("cameras"): vol.All([str], vol.Length(min=1)),
    vol.Optional("live"): str,
}


def _set_list(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> bool:
    """Check the user and the Cast device, then set the list. False after an error."""
    # Home Assistant lets only administrators cast a dashboard.
    if not connection.user.is_admin:
        connection.send_error(
            msg["id"], "unauthorized", "Only a Home Assistant administrator can cast"
        )
        return False
    try:
        _check_target(hass, msg["entity_id"])
        hass.data[CAST_DATA].async_set(msg["cameras"], msg.get("live"), msg["entity_id"])
    except HomeAssistantError as err:
        connection.send_error(msg["id"], "cast_failed", str(err))
        return False
    return True


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/cast/start",
        **LIST_SCHEMA,
        vol.Required("dashboard_path"): str,
        vol.Required("view_path"): str,
    }
)
@websocket_api.async_response
async def ws_start(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Set the list and show the card's dashboard view on the Cast device."""
    if not _set_list(hass, connection, msg):
        return
    try:
        await hass.services.async_call(
            "cast",
            "show_lovelace_view",
            {
                "entity_id": msg["entity_id"],
                "dashboard_path": msg["dashboard_path"],
                "view_path": msg["view_path"],
            },
            blocking=True,
            context=connection.context(msg),
        )
    except HomeAssistantError as err:
        connection.send_error(msg["id"], "cast_failed", str(err))
        return
    connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/cast/update", **LIST_SCHEMA})
@callback
def ws_update(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Change the list of a TV that casts already. The TV follows the change;
    a new cast would load the dashboard on the TV again."""
    if _set_list(hass, connection, msg):
        connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/cast/stop", vol.Required("entity_id"): str}
)
@websocket_api.async_response
async def ws_stop(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """End the cast: the Cast device closes the Home Assistant app."""
    try:
        _check_target(hass, msg["entity_id"])
        await hass.services.async_call(
            "media_player",
            "turn_off",
            {"entity_id": msg["entity_id"]},
            blocking=True,
            context=connection.context(msg),
        )
    except HomeAssistantError as err:
        connection.send_error(msg["id"], "cast_failed", str(err))
        return
    connection.send_result(msg["id"])
