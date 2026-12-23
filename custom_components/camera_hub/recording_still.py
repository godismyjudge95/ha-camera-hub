"""A still picture of a camera's recording at a given time.

Frigate makes one from its recordings (`/api/<camera>/recordings/<time>/
snapshot.jpg`), but the Frigate integration has no proxy for it. The card
shows it at once when the user taps the timeline, before the video loads,
and in place of the video on a device that cannot decode the recording.
"""

from __future__ import annotations

from http import HTTPStatus
import logging
import re
from typing import Any

from aiohttp import ClientError, ClientTimeout, web
from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .const import FRIGATE_DOMAIN

_LOGGER = logging.getLogger(__name__)

# Frigate decodes the frame from the recording segment with ffmpeg.
TIMEOUT = ClientTimeout(total=20)
MAX_HEIGHT = 2160


class RecordingStillView(HomeAssistantView):
    """GET a still of a camera's recording at `frame_time` (epoch seconds)."""

    url = "/api/camera_hub/recording_still/{instance_id}/{camera}/{frame_time}/{height}.jpg"
    name = "api:camera_hub:recording_still"
    requires_auth = True

    async def get(
        self, request: web.Request, instance_id: str, camera: str, frame_time: str, height: str
    ) -> web.StreamResponse:
        """Proxy the still from the Frigate instance with `instance_id`."""
        hass: HomeAssistant = request.app["hass"]
        try:
            time = float(frame_time)
            rows = min(int(height), MAX_HEIGHT)
        except ValueError:
            return web.Response(status=HTTPStatus.BAD_REQUEST)
        if not re.fullmatch(r"[\w-]+", camera):
            return web.Response(status=HTTPStatus.BAD_REQUEST)
        client = _frigate_client(hass, instance_id)
        if client is None:
            return web.Response(status=HTTPStatus.NOT_FOUND)
        session = async_get_clientsession(hass, verify_ssl=client["verify_ssl"])
        url = f"{client['host'].rstrip('/')}/api/{camera}/recordings/{time:.3f}/snapshot.jpg"
        try:
            async with session.get(
                url,
                params={"height": str(rows)},
                headers=await client["auth_headers"](),
                timeout=TIMEOUT,
            ) as response:
                if response.status != HTTPStatus.OK:
                    return web.Response(status=response.status)
                body = await response.read()
        except (ClientError, TimeoutError) as error:
            _LOGGER.debug("Frigate did not send the recording still %s: %s", url, error)
            return web.Response(status=HTTPStatus.BAD_GATEWAY)
        # A recording does not change, so the browser may keep the picture.
        return web.Response(
            body=body,
            content_type="image/jpeg",
            headers={"Cache-Control": "private, max-age=86400"},
        )


def _frigate_client(hass: HomeAssistant, instance_id: str) -> dict[str, Any] | None:
    """The address and auth of the Frigate instance, from the Frigate integration.

    The client is internal to the Frigate integration, so anything unexpected
    counts as no client: the card then shows no still and plays the video.
    """
    for entry_id, entry_data in hass.data.get(FRIGATE_DOMAIN, {}).items():
        if not isinstance(entry_data, dict):
            continue
        config = entry_data.get("config")
        client = entry_data.get("client")
        if not isinstance(config, dict) or client is None:
            continue
        if (config.get("mqtt") or {}).get("client_id", FRIGATE_DOMAIN) != instance_id:
            continue
        host = getattr(client, "_host", None)
        auth_headers = getattr(client, "get_auth_headers", None)
        if not isinstance(host, str) or auth_headers is None:
            return None
        entry = hass.config_entries.async_get_entry(entry_id)
        verify_ssl = bool(entry.data.get("validate_ssl", True)) if entry else True
        return {"host": host, "auth_headers": auth_headers, "verify_ssl": verify_ssl}
    return None


def async_register(hass: HomeAssistant) -> None:
    """Register the view."""
    hass.http.register_view(RecordingStillView())
