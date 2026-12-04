"""Tests for casting cameras to a TV and for the card's dashboard resource."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

from homeassistant.components.lovelace.const import LOVELACE_DATA
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from homeassistant.setup import async_setup_component
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_mock_service
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.camera_hub.cast import STORAGE_KEY

MANIFEST = Path(__file__).parents[1] / "custom_components/camera_hub/manifest.json"
CARD_URL = f"/camera_hub_static/camera-hub-card.js?v={json.loads(MANIFEST.read_text())['version']}"
START = {
    "type": "camera_hub/cast/start",
    "entity_id": "media_player.den_tv",
    "cameras": ["camera.porch", "camera.nursery"],
    "dashboard_path": "dashboard-cameras",
    "view_path": "tv",
}


@pytest.fixture
def den_tv(hass: HomeAssistant) -> None:
    """A Chromecast, a Cast speaker, and a media player of another integration."""
    registry = er.async_get(hass)
    registry.async_get_or_create("media_player", "cast", "den", suggested_object_id="den_tv")
    registry.async_get_or_create(
        "media_player",
        "cast",
        "speaker",
        suggested_object_id="kitchen_speaker",
        original_device_class="speaker",
    )
    registry.async_get_or_create("media_player", "sonos", "kitchen", suggested_object_id="kitchen")
    hass.states.async_set("media_player.den_tv", "off", {"friendly_name": "Den TV"})


async def _send(client: Any, message: dict[str, Any]) -> dict[str, Any]:
    await client.send_json_auto_id(message)
    return await client.receive_json()


async def test_config_lists_only_cast_devices_with_a_screen(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator, den_tv: None, hub: MockConfigEntry
) -> None:
    client = await hass_ws_client(hass)

    response = await _send(client, {"type": "camera_hub/config"})

    assert response["result"]["cast_targets"] == [
        {"entity_id": "media_player.den_tv", "name": "Den TV"}
    ]


async def test_cast_shows_the_view_and_the_tv_follows_the_list(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator, den_tv: None, hub: MockConfigEntry
) -> None:
    shows = async_mock_service(hass, "cast", "show_lovelace_view")
    tv = await hass_ws_client(hass)
    phone = await hass_ws_client(hass)
    assert (await _send(tv, {"type": "camera_hub/cast/subscribe"}))["success"]
    assert (await tv.receive_json())["event"] == {"cameras": [], "live": None, "player": None}

    assert (await _send(phone, START))["success"]

    assert shows[0].data == {
        "entity_id": "media_player.den_tv",
        "dashboard_path": "dashboard-cameras",
        "view_path": "tv",
    }
    assert (await tv.receive_json())["event"] == {
        "cameras": ["camera.porch", "camera.nursery"],
        "live": "camera.porch",
        "player": "media_player.den_tv",
    }


async def test_update_changes_the_list_without_a_new_cast(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator, den_tv: None, hub: MockConfigEntry
) -> None:
    shows = async_mock_service(hass, "cast", "show_lovelace_view")
    tv = await hass_ws_client(hass)
    phone = await hass_ws_client(hass)
    await _send(tv, {"type": "camera_hub/cast/subscribe"})
    await tv.receive_json()

    update = {
        "type": "camera_hub/cast/update",
        "entity_id": "media_player.den_tv",
        "cameras": ["camera.porch", "camera.nursery"],
        "live": "camera.nursery",
    }
    assert (await _send(phone, update))["success"]

    assert not shows
    assert (await tv.receive_json())["event"]["live"] == "camera.nursery"


async def test_the_live_camera_must_be_in_the_list(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator, den_tv: None, hub: MockConfigEntry
) -> None:
    shows = async_mock_service(hass, "cast", "show_lovelace_view")
    client = await hass_ws_client(hass)

    response = await _send(client, {**START, "live": "camera.garage"})

    assert response["error"]["message"] == "The live camera camera.garage is not in the list"
    assert not shows


async def test_only_an_administrator_can_change_the_list(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
    den_tv: None,
    hub: MockConfigEntry,
) -> None:
    client = await hass_ws_client(hass, hass_read_only_access_token)
    update = {
        "type": "camera_hub/cast/update",
        "entity_id": "media_player.den_tv",
        "cameras": ["camera.porch"],
    }

    response = await _send(client, update)

    assert response["error"]["code"] == "unauthorized"


async def test_the_list_survives_a_restart(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    hass_storage: dict[str, Any],
    mocked_mqtt: None,
    frigate_cameras: None,
    hub_entry: MockConfigEntry,
) -> None:
    hass_storage[STORAGE_KEY] = {
        "version": 1,
        "key": STORAGE_KEY,
        "data": {"cameras": ["camera.porch"], "player": "media_player.den_tv"},
    }
    assert await hass.config_entries.async_setup(hub_entry.entry_id)
    await hass.async_block_till_done()
    client = await hass_ws_client(hass)

    await _send(client, {"type": "camera_hub/cast/subscribe"})

    # A list saved before 0.13 has no live camera: the first one is live.
    assert (await client.receive_json())["event"] == {
        "cameras": ["camera.porch"],
        "live": "camera.porch",
        "player": "media_player.den_tv",
    }


async def test_only_an_administrator_can_cast(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
    den_tv: None,
    hub: MockConfigEntry,
) -> None:
    shows = async_mock_service(hass, "cast", "show_lovelace_view")
    client = await hass_ws_client(hass, hass_read_only_access_token)

    response = await _send(client, START)

    assert response["error"]["message"] == "Only a Home Assistant administrator can cast"
    assert not shows


async def test_a_player_of_another_integration_is_refused(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator, den_tv: None, hub: MockConfigEntry
) -> None:
    client = await hass_ws_client(hass)

    response = await _send(client, {**START, "entity_id": "media_player.kitchen"})

    assert response["error"]["message"] == "media_player.kitchen is not a Cast device"


async def test_stop_turns_the_cast_device_off(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator, den_tv: None, hub: MockConfigEntry
) -> None:
    turn_off = async_mock_service(hass, "media_player", "turn_off")
    client = await hass_ws_client(hass)

    assert (
        await _send(client, {"type": "camera_hub/cast/stop", "entity_id": "media_player.den_tv"})
    )["success"]
    assert turn_off[0].data == {"entity_id": "media_player.den_tv"}


def _resources(hass_storage: dict[str, Any], urls: list[str]) -> None:
    hass_storage["lovelace_resources"] = {
        "version": 1,
        "key": "lovelace_resources",
        "data": {
            "items": [
                {"id": f"id{index}", "type": "module", "url": url} for index, url in enumerate(urls)
            ]
        },
    }


async def _resource_urls(hass: HomeAssistant) -> list[str]:
    return [item["url"] for item in hass.data[LOVELACE_DATA].resources.async_items()]


async def test_card_is_added_to_the_dashboard_resources(
    hass: HomeAssistant, hass_storage: dict[str, Any], hub: MockConfigEntry
) -> None:
    assert await _resource_urls(hass) == [CARD_URL]


async def test_an_old_card_resource_gets_the_new_version(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    mocked_mqtt: None,
    frigate_cameras: None,
    hub_entry: MockConfigEntry,
) -> None:
    _resources(hass_storage, ["/local/other.js", "/camera_hub_static/camera-hub-card.js?v=0.10.0"])

    assert await hass.config_entries.async_setup(hub_entry.entry_id)
    await hass.async_block_till_done()

    assert await _resource_urls(hass) == ["/local/other.js", CARD_URL]


async def test_yaml_resources_are_left_alone(
    hass: HomeAssistant, mocked_mqtt: None, frigate_cameras: None, hub_entry: MockConfigEntry
) -> None:
    assert await async_setup_component(hass, "lovelace", {"lovelace": {"resource_mode": "yaml"}})

    assert await hass.config_entries.async_setup(hub_entry.entry_id)
    await hass.async_block_till_done()

    assert await _resource_urls(hass) == []
