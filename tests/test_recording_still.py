"""Tests for the still of a camera's recording at a time."""

from __future__ import annotations

from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker
from pytest_homeassistant_custom_component.typing import ClientSessionGenerator

FRIGATE = "http://frigate.local:5000"


class FakeFrigateClient:
    """The parts of the Frigate integration's client the view uses."""

    _host = FRIGATE

    async def get_auth_headers(self) -> dict[str, str]:
        return {"Authorization": "Bearer frigate-token"}


async def _setup(hass: HomeAssistant, hub_entry: MockConfigEntry) -> None:
    hass.data["frigate"]["frigate_entry"]["client"] = FakeFrigateClient()
    assert await hass.config_entries.async_setup(hub_entry.entry_id)
    await hass.async_block_till_done()


async def test_proxies_the_still_from_frigate(
    hass: HomeAssistant,
    mocked_mqtt: None,
    frigate_cameras: None,
    hub_entry: MockConfigEntry,
    hass_client: ClientSessionGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    aioclient_mock.get(
        f"{FRIGATE}/api/porch/recordings/1700000000.500/snapshot.jpg?height=360",
        content=b"jpeg bytes",
    )
    await _setup(hass, hub_entry)
    client = await hass_client()

    response = await client.get(
        "/api/camera_hub/recording_still/frigate/porch/1700000000.5/360.jpg"
    )

    assert response.status == 200
    assert response.headers["Content-Type"] == "image/jpeg"
    assert await response.read() == b"jpeg bytes"
    assert aioclient_mock.mock_calls[0][3] == {"Authorization": "Bearer frigate-token"}


async def test_reports_a_missing_recording(
    hass: HomeAssistant,
    mocked_mqtt: None,
    frigate_cameras: None,
    hub_entry: MockConfigEntry,
    hass_client: ClientSessionGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    aioclient_mock.get(
        f"{FRIGATE}/api/porch/recordings/1700000000.000/snapshot.jpg?height=360", status=404
    )
    await _setup(hass, hub_entry)
    client = await hass_client()

    response = await client.get("/api/camera_hub/recording_still/frigate/porch/1700000000/360.jpg")

    assert response.status == 404


async def test_an_unknown_frigate_instance_has_no_still(
    hass: HomeAssistant,
    mocked_mqtt: None,
    frigate_cameras: None,
    hub_entry: MockConfigEntry,
    hass_client: ClientSessionGenerator,
) -> None:
    await _setup(hass, hub_entry)
    client = await hass_client()

    response = await client.get("/api/camera_hub/recording_still/other/porch/1700000000/360.jpg")

    assert response.status == 404
