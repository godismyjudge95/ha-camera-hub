"""Serve the Camera Hub card and load it on every dashboard."""

from __future__ import annotations

import logging
from pathlib import Path

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.components.lovelace.const import LOVELACE_DATA, MODE_STORAGE
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration

from .const import CARD_FILENAME, DOMAIN, FRONTEND_URL_BASE

_LOGGER = logging.getLogger(__name__)

FRONTEND_DIR = Path(__file__).parent / "frontend"
CARD_PATH = f"{FRONTEND_URL_BASE}/{CARD_FILENAME}"


async def async_register_frontend(hass: HomeAssistant) -> None:
    """Serve the card bundle and add it to the frontend.

    The version query string makes browsers fetch the new bundle after an
    update, even though the static files are served with cache headers.
    """
    integration = await async_get_integration(hass, DOMAIN)
    await hass.http.async_register_static_paths(
        [StaticPathConfig(FRONTEND_URL_BASE, str(FRONTEND_DIR), cache_headers=True)]
    )
    url = f"{CARD_PATH}?v={integration.version}"
    add_extra_js_url(hass, url)
    await _async_register_resource(hass, url)


async def _async_register_resource(hass: HomeAssistant, url: str) -> None:
    """Keep the card in the dashboard resources, at `url`.

    The Home Assistant Cast receiver loads the dashboard resources only, not
    the extra modules. The URL is the same as the extra module's, so a
    browser that gets both loads the card once.
    """
    lovelace = hass.data[LOVELACE_DATA]
    if lovelace.resource_mode != MODE_STORAGE:
        _LOGGER.info("For Home Assistant Cast, add the dashboard resource %s (module)", url)
        return
    resources = lovelace.resources
    if not resources.loaded:
        await resources.async_load()
        resources.loaded = True
    for item in resources.async_items():
        if item["url"].split("?")[0] == CARD_PATH:
            if item["url"] != url:
                await resources.async_update_item(item["id"], {"url": url})
            return
    await resources.async_create_item({"res_type": "module", "url": url})
