"""Camera Hub simulator: a fake Home Assistant with a fake (or real) Frigate.

The card runs in a plain browser page (sim/static/index.html) with a fake
`hass` object. This server answers that page's websocket calls the way Home
Assistant and the Frigate integration do. Media comes from frigate.py:
generated footage by default, or a real Frigate with --frigate.

Every byte of media goes through SETTINGS, which the page's control panel
(or POST /sim/control) changes while the card runs: latency, bandwidth,
failed requests, dropped streams, Frigate's slow recording server, a Home
Assistant connection that goes down, and streams whose codec the browser is
told it cannot play (as on the kitchen tablet). Scenarios ring the doorbell
and start or end an alert.

Run:  .venv/bin/python sim/server.py                 (generated footage)
      .venv/bin/python sim/server.py --frigate HOST  (a real Frigate, read-only)
Open: http://localhost:8124/
"""

from __future__ import annotations

import argparse
import asyncio
import json
import logging
from pathlib import Path
import random
import re
import time
from typing import Any
from urllib.parse import quote

import aiohttp
from aiohttp import web
from frigate import FakeFrigate, Media, RealFrigate
import mp4

LOG = logging.getLogger("sim")
STATIC = Path(__file__).parent / "static"
INSTANCE_ID = "sim"
DOORBELL_ENTITY = "binary_sensor.camera_hub_doorbell"

# Changed at run time through /sim/control.
SETTINGS: dict[str, Any] = {
    # Added to every media request and stream message, in milliseconds.
    "latency_ms": 0,
    "jitter_ms": 0,
    # Total speed of all media in kilobits per second; 0 is unlimited.
    "bandwidth_kbps": 0,
    # Share of media requests (recordings, clips, stills) that fail with 500.
    "http_error_rate": 0.0,
    # Live streams close after this many seconds; 0 keeps them open.
    "stream_drop_after_s": 0,
    # Delay of Home Assistant websocket answers, in milliseconds.
    "ha_latency_ms": 0,
    # Time the fake Frigate takes for each recording request, as the real
    # one does (about 1.4 s, measured).
    "frigate_vod_ms": 1400,
    # Time the fake Frigate takes for a still of a recording (it decodes a
    # frame with ffmpeg). An estimate, not measured on the real server.
    "frigate_still_ms": 400,
    # Streams (regular expression on the go2rtc name) whose codec the
    # browser is told is unsupported, so the card must use the fallback.
    # Recordings of a camera whose main stream matches are unsupported too,
    # as all recordings are on the wall tablet.
    "undecodable_streams": "",
    # Home Assistant calls (regular expression on the message type, or on
    # "domain.service" for a service call) that fail, to test the card's
    # error feedback: for example "frigate.ptz|camera_hub.pause_zone".
    "failing_ha_calls": "",
    # The fake Frigate has no recording in the local hour that started this
    # many hours ago (0: no gap), to test clips of time without recording.
    "recording_gap_hours_ago": 0,
}


class Bandwidth:
    """One shared token bucket for all media, like one Wi-Fi link."""

    def __init__(self) -> None:
        self._next_free = 0.0
        self._lock = asyncio.Lock()

    async def take(self, size: int) -> None:
        kbps = SETTINGS["bandwidth_kbps"]
        if not kbps:
            return
        async with self._lock:
            now = time.monotonic()
            start = max(now, self._next_free)
            self._next_free = start + size * 8 / (kbps * 1000)
            wait = self._next_free - now
        if wait > 0:
            await asyncio.sleep(wait)


BANDWIDTH = Bandwidth()

# Tasks started without a wait, kept until they end so they are not collected.
TASKS: set[asyncio.Task[Any]] = set()


def start_task(coroutine: Any) -> None:
    task = asyncio.ensure_future(coroutine)
    TASKS.add(task)
    task.add_done_callback(TASKS.discard)


async def delay() -> None:
    latency = SETTINGS["latency_ms"] + random.uniform(0, SETTINGS["jitter_ms"])
    if latency > 0:
        await asyncio.sleep(latency / 1000)


class Sim:
    """The fake Home Assistant: entity states, websocket clients, Frigate."""

    def __init__(self, frigate: FakeFrigate | RealFrigate) -> None:
        self.frigate = frigate
        self.session: aiohttp.ClientSession | None = None
        self.config: dict[str, Any] = {}
        self.states: dict[str, dict[str, Any]] = {}
        self.clients: set[HaClient] = set()
        self.live_streams: set[web.WebSocketResponse] = set()
        # The cameras cast to a TV (camera_hub/cast/*).
        self.cast: dict[str, Any] = {"cameras": [], "live": None, "player": None}

    async def start(self) -> None:
        self.session = aiohttp.ClientSession(
            timeout=aiohttp.ClientTimeout(total=None, sock_connect=10)
        )
        await self.frigate.start(self.session)
        cameras = self.frigate.hub_cameras(INSTANCE_ID)
        doorbell = next(c for c in cameras if c["frigate_name"] == self.frigate.doorbell_camera())
        self.config = {
            "version": "sim",
            "cameras": cameras,
            "default_camera": cameras[0]["entity_id"],
            "return_after_seconds": 0,
            "zones": [
                {
                    "id": "front",
                    "name": "Front",
                    "cameras": [doorbell["entity_id"]],
                    "notify": True,
                    "switch_entity": "switch.camera_hub_front_notifications",
                    "paused_until_entity": "sensor.camera_hub_front_paused_until",
                }
            ],
            "cast_targets": [
                {"entity_id": "media_player.den_tv", "name": "Den TV"},
                {"entity_id": "media_player.kitchen_display", "name": "Kitchen display"},
            ],
            "doorbell": {
                "camera": doorbell,
                "active_entity": DOORBELL_ENTITY,
                "tablet_user_id": None,
                "tablet_path": None,
            },
        }
        for camera in cameras:
            self.set_state(
                camera["entity_id"],
                "idle",
                {
                    "entity_picture": f"/api/camera_proxy/{camera['entity_id']}?token=sim",
                    "friendly_name": camera["name"],
                },
            )
        self.set_state(DOORBELL_ENTITY, "off", {})
        for zone in self.config["zones"]:
            self.set_state(zone["switch_entity"], "on", {})
            self.set_state(zone["paused_until_entity"], "unknown", {})
        LOG.info("Simulating %d cameras with %s", len(cameras), type(self.frigate).__name__)

    async def stop(self) -> None:
        self.frigate.stop()
        if self.session:
            await self.session.close()

    def set_state(self, entity_id: str, state: str, attributes: dict[str, Any]) -> None:
        now = time.strftime("%Y-%m-%dT%H:%M:%S%z")
        self.states[entity_id] = {
            "entity_id": entity_id,
            "state": state,
            "attributes": attributes,
            "last_changed": now,
            "last_updated": now,
        }
        for client in list(self.clients):
            client.push_state(self.states[entity_id])

    # --- Scenarios ----------------------------------------------------------

    def ring(self, trigger: str = "ring") -> None:
        self.set_state(
            DOORBELL_ENTITY,
            "on",
            {"trigger": trigger, "started_at": time.strftime("%Y-%m-%dT%H:%M:%S%z")},
        )

    def end_ring(self) -> None:
        self.set_state(DOORBELL_ENTITY, "off", {})

    def alert(self, kind: str, camera: str) -> None:
        review = self.frigate.new_review(kind, camera)
        message = json.dumps({"type": kind, "after": review})
        for client in list(self.clients):
            client.push_review(message)

    async def drop_ha(self, seconds: float) -> None:
        """Closes every fake Home Assistant connection; the page reconnects."""
        SETTINGS["ha_down_until"] = time.monotonic() + seconds
        for client in list(self.clients):
            await client.ws.close()

    async def drop_streams(self) -> None:
        for ws in list(self.live_streams):
            await ws.close()


class HaClient:
    """One page's fake Home Assistant websocket."""

    def __init__(self, sim: Sim, ws: web.WebSocketResponse) -> None:
        self.sim = sim
        self.ws = ws
        self.entity_subs: set[int] = set()
        self.review_subs: set[int] = set()
        self.cast_subs: set[int] = set()

    def send(self, message: dict[str, Any]) -> None:
        if not self.ws.closed:
            start_task(self.ws.send_json(message))

    def push_state(self, state: dict[str, Any]) -> None:
        for sub in self.entity_subs:
            self.send({"id": sub, "type": "event", "event": {"state": state}})

    def push_review(self, raw: str) -> None:
        for sub in self.review_subs:
            self.send({"id": sub, "type": "event", "event": raw})

    def push_cast(self) -> None:
        for sub in self.cast_subs:
            self.send({"id": sub, "type": "event", "event": self.sim.cast})

    async def handle(self, message: dict[str, Any]) -> None:
        if SETTINGS["ha_latency_ms"]:
            await asyncio.sleep(SETTINGS["ha_latency_ms"] / 1000)
        msg_id = message["id"]
        try:
            if failing_call(message):
                raise RuntimeError("Failed on purpose (simulated)")
            result = await self.answer(msg_id, message)
        except Exception as error:
            LOG.warning("%s failed: %s", message.get("type"), error)
            self.send(
                {
                    "id": msg_id,
                    "type": "result",
                    "success": False,
                    "error": {"code": "sim_error", "message": str(error)},
                }
            )
            return
        self.send({"id": msg_id, "type": "result", "success": True, "result": result})

    async def answer(self, msg_id: int, message: dict[str, Any]) -> Any:
        kind = message["type"]
        sim = self.sim
        frigate = sim.frigate
        if kind == "sim/states":
            self.entity_subs.add(msg_id)
            return list(sim.states.values())
        if kind == "camera_hub/config":
            return sim.config
        if kind == "auth/sign_path":
            path = message["path"]
            return {"path": f"{path}{'&' if '?' in path else '?'}authSig=sim"}
        if kind == "camera_hub/log":
            LOG.info(
                "card %s [%s] %s %s",
                message["level"],
                message["scope"],
                message["message"],
                message.get("details", ""),
            )
            return None
        if kind == "frigate/reviews/subscribe":
            self.review_subs.add(msg_id)
            return None
        if kind == "camera_hub/cast/subscribe":
            self.cast_subs.add(msg_id)
            # The list follows the result, as in Home Assistant.
            asyncio.get_running_loop().call_later(0.05, self.push_cast)
            return None
        if kind in ("camera_hub/cast/start", "camera_hub/cast/update"):
            LOG.info("%s %s to %s", kind, message["cameras"], message["entity_id"])
            cameras = message["cameras"]
            live = message.get("live")
            sim.cast = {
                "cameras": cameras,
                "live": live if live in cameras else cameras[0],
                "player": message["entity_id"],
            }
            for client in sim.clients:
                client.push_cast()
            if kind == "camera_hub/cast/start":
                # A Cast device that runs Home Assistant Cast reports its app id.
                sim.set_state(message["entity_id"], "playing", {"app_id": "A078F6B0"})
            return None
        if kind == "camera_hub/cast/stop":
            LOG.info("cast stopped on %s", message["entity_id"])
            sim.set_state(message["entity_id"], "off", {})
            return None
        if kind == "unsubscribe_events":
            self.cast_subs.discard(message.get("subscription"))
            self.review_subs.discard(message.get("subscription"))
            self.entity_subs.discard(message.get("subscription"))
            return None
        if kind == "frigate/reviews/get":
            return await frigate.get_reviews(message)
        if kind == "frigate/recordings/get":
            return await frigate.recordings_get(
                message["camera"], message.get("after", 0), message.get("before", time.time())
            )
        if kind == "frigate/recordings/summary":
            return await frigate.recordings_summary(
                message["camera"], message.get("timezone", "utc")
            )
        if kind == "frigate/ptz/info":
            return {"features": ["pt", "zoom"], "presets": ["home", "Gate"]}
        if kind == "camera/webrtc/get_client_config":
            return {"configuration": {"iceServers": []}}
        if kind == "camera/stream":
            camera = message["entity_id"].split(".", 1)[1]
            stream = next(c["stream"] for c in sim.config["cameras"] if c["frigate_name"] == camera)
            return {"url": f"/sim/hls/{quote(stream)}/stream.m3u8"}
        if kind == "call_service":
            return self.call_service(
                message["domain"], message["service"], message.get("service_data") or {}
            )
        raise ValueError(f"The simulator does not know {kind}")

    def call_service(self, domain: str, service: str, data: dict[str, Any]) -> None:
        sim = self.sim
        LOG.info("service %s.%s %s", domain, service, data)
        if (domain, service) == ("camera_hub", "dismiss_doorbell"):
            sim.end_ring()
        elif (domain, service) == ("camera_hub", "pause_zone"):
            until = time.strftime(
                "%Y-%m-%dT%H:%M:%S%z", time.localtime(time.time() + 60 * data.get("minutes", 30))
            )
            for zone in sim.config["zones"]:
                if data.get("zone") in (zone["id"], "all"):
                    sim.set_state(zone["switch_entity"], "off", {})
                    sim.set_state(zone["paused_until_entity"], until, {})
        elif (domain, service) == ("camera_hub", "resume_zone"):
            for zone in sim.config["zones"]:
                if data.get("zone") in (zone["id"], "all"):
                    sim.set_state(zone["switch_entity"], "on", {})
                    sim.set_state(zone["paused_until_entity"], "unknown", {})


# --- Routes -----------------------------------------------------------------

routes = web.RouteTableDef()


def sim_of(request: web.Request) -> Sim:
    return request.app["sim"]


@routes.get("/")
# A dashboard view path, as in Home Assistant, which the Cast dialog casts.
@routes.get("/dashboard-cameras/{view}")
async def index(_: web.Request) -> web.FileResponse:
    return web.FileResponse(STATIC / "index.html", headers={"Cache-Control": "no-store"})


@routes.get("/sim/ws")
async def ha_websocket(request: web.Request) -> web.StreamResponse:
    if time.monotonic() < SETTINGS.get("ha_down_until", 0):
        raise web.HTTPServiceUnavailable(text="Home Assistant is down (simulated)")
    ws = web.WebSocketResponse(heartbeat=30)
    await ws.prepare(request)
    client = HaClient(sim_of(request), ws)
    sim_of(request).clients.add(client)
    try:
        async for message in ws:
            if message.type == aiohttp.WSMsgType.TEXT:
                start_task(client.handle(json.loads(message.data)))
    finally:
        sim_of(request).clients.discard(client)
    return ws


@routes.get("/sim/control")
async def get_control(_: web.Request) -> web.Response:
    return web.json_response({k: v for k, v in SETTINGS.items() if k != "ha_down_until"})


@routes.post("/sim/control")
async def post_control(request: web.Request) -> web.Response:
    body = await request.json()
    sim = sim_of(request)
    for key, value in (body.get("settings") or {}).items():
        if key in SETTINGS:
            SETTINGS[key] = type(SETTINGS[key])(value)
    action = body.get("action")
    camera = body.get("camera") or sim.config["doorbell"]["camera"]["frigate_name"]
    if action == "ring":
        sim.ring(body.get("trigger", "ring"))
    elif action == "end_ring":
        sim.end_ring()
    elif action == "alert_start":
        sim.alert("new", camera)
    elif action == "alert_end":
        sim.alert("end", camera)
    elif action == "drop_ha":
        await sim.drop_ha(float(body.get("seconds", 5)))
    elif action == "drop_streams":
        await sim.drop_streams()
    if body:
        LOG.info("control %s", body)
    return await get_control(request)


def failing_call(message: dict[str, Any]) -> bool:
    pattern = SETTINGS["failing_ha_calls"]
    if not pattern:
        return False
    name = message["type"]
    if name == "call_service":
        name = f"{message['domain']}.{message['service']}"
    return re.search(pattern, name) is not None


def undecodable(stream: str) -> bool:
    pattern = SETTINGS["undecodable_streams"]
    return bool(pattern) and re.search(pattern, stream) is not None


@routes.get("/api/frigate/{instance}/go2rtc/ws/api/ws")
async def live_stream(request: web.Request) -> web.StreamResponse:
    """go2rtc's websocket API, with latency, bandwidth, drops and codec faults."""
    sim = sim_of(request)
    stream = request.query.get("src", "")
    await delay()
    client = web.WebSocketResponse()
    await client.prepare(request)
    sim.live_streams.add(client)
    assert sim.session
    opened = time.monotonic()
    try:
        async with sim.session.ws_connect(
            f"{sim.frigate.go2rtc_ws}?src={quote(stream)}", max_msg_size=0
        ) as upstream:

            async def to_go2rtc() -> None:
                async for message in client:
                    if message.type == aiohttp.WSMsgType.TEXT:
                        await delay()
                        await upstream.send_str(message.data)

            async def to_page() -> None:
                drop_after = SETTINGS["stream_drop_after_s"]
                async for message in upstream:
                    if drop_after and time.monotonic() - opened > drop_after:
                        LOG.info("dropping the stream %s (simulated)", stream)
                        break
                    if message.type == aiohttp.WSMsgType.TEXT:
                        data = message.data
                        if undecodable(stream) and '"type":"mse"' in data.replace(" ", ""):
                            # The browser rejects this codec, as the tablet's
                            # decoder rejects a stream it cannot play.
                            payload = json.loads(data)
                            payload["value"] = 'video/mp4; codecs="avc1.640040"'
                            data = json.dumps(payload)
                        await delay()
                        await client.send_str(data)
                    elif message.type == aiohttp.WSMsgType.BINARY:
                        await BANDWIDTH.take(len(message.data))
                        await client.send_bytes(message.data)
                    else:
                        break

            tasks = [asyncio.ensure_future(to_go2rtc()), asyncio.ensure_future(to_page())]
            _, pending = await asyncio.wait(tasks, return_when=asyncio.FIRST_COMPLETED)
            for task in pending:
                task.cancel()
    except aiohttp.ClientError as error:
        LOG.warning("go2rtc refused %s: %s", stream, error)
    finally:
        sim.live_streams.discard(client)
        await client.close()
    return client


async def send(request: web.Request, media: Media, *, cache: bool = False) -> web.StreamResponse:
    """Sends media through the network settings."""
    response = web.StreamResponse(status=media.status)
    response.content_type = media.content_type
    response.content_length = len(media.body)
    response.headers["Cache-Control"] = "max-age=3600" if cache else "no-store"
    await response.prepare(request)
    for offset in range(0, len(media.body), 16 * 1024):
        chunk = media.body[offset : offset + 16 * 1024]
        await BANDWIDTH.take(len(chunk))
        await response.write(chunk)
    await response.write_eof()
    return response


async def media_start() -> None:
    await delay()
    if random.random() < SETTINGS["http_error_rate"]:
        raise web.HTTPInternalServerError(text="Failed on purpose (simulated)")


@routes.get("/api/frigate/{instance}/vod/{path:.+}")
async def vod(request: web.Request) -> web.StreamResponse:
    await media_start()
    path = request.match_info["path"]
    media = await sim_of(request).frigate.vod(path)
    if path.endswith("/init.mp4") and undecodable(path.split("/", 1)[0]):
        # The browser does not play the codec the init segment names, as
        # the wall tablet does not play the cameras' recordings.
        media = Media(mp4.with_unknown_profile(media.body), media.content_type, media.status)
    return await send(request, media)


@routes.get("/api/camera_hub/recording_still/{instance}/{camera}/{time}/{height}.jpg")
async def recording_still(request: web.Request) -> web.StreamResponse:
    """Camera Hub's proxy of Frigate's still of a recording."""
    await media_start()
    info = request.match_info
    media = await sim_of(request).frigate.recording_still(
        info["camera"], float(info["time"]), int(info["height"])
    )
    return await send(request, media, cache=True)


@routes.get("/api/frigate/{instance}/clips/{path:.+}")
async def thumbnail(request: web.Request) -> web.StreamResponse:
    await media_start()
    return await send(
        request, await sim_of(request).frigate.thumbnail(request.match_info["path"]), cache=True
    )


@routes.get("/api/frigate/{instance}/recording/{camera}/start/{start}/end/{end}")
async def recording_clip(request: web.Request) -> web.StreamResponse:
    await media_start()
    info = request.match_info
    media = await sim_of(request).frigate.clip(
        info["camera"], float(info["start"]), float(info["end"])
    )
    return await send(request, media)


@routes.get("/api/camera_proxy/{entity_id}")
async def camera_still(request: web.Request) -> web.StreamResponse:
    await media_start()
    camera = request.match_info["entity_id"].split(".", 1)[1]
    return await send(request, await sim_of(request).frigate.still(camera), cache=True)


@routes.get("/sim/hls/{stream}/{file:.+}")
async def hls(request: web.Request) -> web.StreamResponse:
    """go2rtc's HLS, for browsers without MSE (Home Assistant's camera/stream)."""
    sim = sim_of(request)
    assert sim.session
    info = request.match_info
    url = (
        f"{sim.frigate.go2rtc_http}/api/stream.m3u8?src={quote(info['stream'])}"
        if info["file"] == "stream.m3u8"
        else f"{sim.frigate.go2rtc_http}/api/{info['file']}?{request.query_string}"
    )
    await media_start()
    async with sim.session.get(url) as upstream:
        body = await upstream.read()
        text_type = upstream.headers.get("Content-Type", "application/octet-stream")
        if info["file"] == "stream.m3u8":
            # go2rtc's playlist links to /api/...; keep them under /sim/hls/.
            body = body.replace(b"hls/", f"/sim/hls/{info['stream']}/hls/".encode())
        return await send(request, Media(body, text_type, upstream.status))


@routes.get("/{file}")
async def static_file(request: web.Request) -> web.FileResponse:
    path = STATIC / request.match_info["file"]
    if not path.is_file():
        raise web.HTTPNotFound()
    return web.FileResponse(path, headers={"Cache-Control": "no-store"})


async def make_app(frigate_host: str | None) -> web.Application:
    app = web.Application()
    sim = Sim(RealFrigate(frigate_host, SETTINGS) if frigate_host else FakeFrigate(SETTINGS))
    await sim.start()
    if frigate_host:
        # The real Frigate is slow by itself.
        SETTINGS["frigate_vod_ms"] = 0
    app["sim"] = sim
    app.add_routes(routes)

    async def close(_: web.Application) -> None:
        await sim.stop()

    app.on_cleanup.append(close)
    return app


def main() -> None:
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    parser.add_argument(
        "--frigate",
        help="a real Frigate host (ports 5000 and 1984), read-only; default: generated footage",
    )
    parser.add_argument("--port", type=int, default=8124)
    args = parser.parse_args()
    logging.basicConfig(
        level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s"
    )
    logging.getLogger("aiohttp.access").setLevel(logging.WARNING)
    web.run_app(make_app(args.frigate), port=args.port)


if __name__ == "__main__":
    main()
