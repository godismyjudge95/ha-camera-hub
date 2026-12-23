"""The two Frigates the simulator can use.

FakeFrigate (the default) makes everything from generated footage (see
footage.py): a local go2rtc plays each camera's loops as live main and sub
streams, recordings exist for every second of the last 7 days (cut from the
loops), and alerts are made up. No real camera picture is used.

RealFrigate proxies a real Frigate, read-only, for checks against real
streams and recordings.

Both answer the same calls; server.py puts the network settings around them.
"""

from __future__ import annotations

import asyncio
import json
import math
from pathlib import Path
import random
import subprocess
import time
from typing import Any
from urllib.parse import quote

import aiohttp
import mp4

HERE = Path(__file__).parent
FOOTAGE = HERE / "footage"
GO2RTC = HERE / "bin" / "go2rtc"
LOOP_SEGMENTS = 6
SEGMENT_SECONDS = 10
DAYS = 7
OBJECTS = ["person", "person", "person", "car", "dog", "cat"]


class Media:
    """A response body for server.py to send through the network settings."""

    def __init__(self, body: bytes, content_type: str, status: int = 200) -> None:
        self.body = body
        self.content_type = content_type
        self.status = status


class FakeFrigate:
    go2rtc_api = "127.0.0.1:11984"

    def __init__(self, settings: dict[str, Any]) -> None:
        self.settings = settings
        self.cameras: list[dict[str, Any]] = json.loads((HERE / "cameras.json").read_text())
        self.process: subprocess.Popen | None = None
        self.reviews = self._make_reviews()

    @property
    def go2rtc_ws(self) -> str:
        return f"ws://{self.go2rtc_api}/api/ws"

    @property
    def go2rtc_http(self) -> str:
        return f"http://{self.go2rtc_api}"

    async def start(self, session: aiohttp.ClientSession) -> None:
        missing = [c["id"] for c in self.cameras if not (FOOTAGE / c["id"] / "still.jpg").exists()]
        if missing:
            raise SystemExit(
                f"No footage for {', '.join(missing)}: run python3 sim/footage.py first"
            )
        if not GO2RTC.exists():
            raise SystemExit(
                "go2rtc is missing: GOBIN=$PWD/sim/bin go install github.com/AlexxIT/go2rtc@v1.9.9"
            )
        config = FOOTAGE / "go2rtc.yaml"
        streams = {}
        for camera in self.cameras:
            for kind, name in (("main", camera["id"]), ("sub", f"{camera['id']}_sub")):
                path = FOOTAGE / camera["id"] / f"{kind}.mp4"
                streams[name] = (
                    "exec:ffmpeg -hide_banner -loglevel error -re -stream_loop -1 "
                    f"-i {path} -c copy -rtsp_transport tcp -f rtsp {{output}}"
                )
        config.write_text(
            json.dumps(
                {
                    "api": {"listen": self.go2rtc_api},
                    "rtsp": {"listen": "127.0.0.1:18554"},
                    "webrtc": {"listen": ""},
                    "log": {"level": "warn"},
                    "streams": streams,
                }
            )
        )
        self.process = subprocess.Popen([str(GO2RTC), "-config", str(config)])
        for _ in range(50):
            try:
                async with session.get(f"{self.go2rtc_http}/api/streams"):
                    return
            except aiohttp.ClientError:
                await asyncio.sleep(0.1)
        raise SystemExit("go2rtc did not start")

    def stop(self) -> None:
        if self.process:
            self.process.terminate()

    # --- Setup ------------------------------------------------------------

    def hub_cameras(self, instance_id: str) -> list[dict[str, Any]]:
        return [
            {
                "entity_id": f"camera.{c['id']}",
                "name": c["name"],
                "frigate_name": c["id"],
                "instance_id": instance_id,
                "stream": c["id"],
                "fallback_stream": f"{c['id']}_sub",
                "talk": False,
                "ptz": bool(c.get("ptz")),
            }
            for c in self.cameras
        ]

    def doorbell_camera(self) -> str:
        return next((c["id"] for c in self.cameras if c.get("doorbell")), self.cameras[0]["id"])

    # --- Alerts -----------------------------------------------------------

    def _make_reviews(self) -> list[dict[str, Any]]:
        """Made-up alerts and detections for the last DAYS days, newest first."""
        rng = random.Random(7)
        now = time.time()
        reviews = []
        for camera in self.cameras:
            at = now - DAYS * 86_400
            while True:
                at += rng.uniform(20 * 60, 150 * 60)
                if at > now - 120:
                    break
                length = rng.uniform(8, 70)
                severity = "alert" if rng.random() < 0.45 else "detection"
                reviews.append(
                    self._review(
                        f"{camera['id']}-{int(at)}",
                        camera["id"],
                        at,
                        at + length,
                        severity,
                        rng.choice(OBJECTS),
                    )
                )
        return sorted(reviews, key=lambda r: r["start_time"], reverse=True)

    @staticmethod
    def _review(
        review_id: str, camera: str, start: float, end: float | None, severity: str, label: str
    ) -> dict[str, Any]:
        return {
            "id": review_id,
            "camera": camera,
            "start_time": start,
            "end_time": end,
            "severity": severity,
            "thumb_path": f"/media/frigate/clips/review/thumb-{camera}-{review_id}.jpg",
            "data": {"objects": [label], "sub_labels": []},
        }

    def new_review(self, kind: str, camera: str) -> dict[str, Any]:
        now = time.time()
        if kind == "new":
            review = self._review("sim-alert", camera, now - 3, None, "alert", "person")
        else:
            review = self._review("sim-alert", camera, now - 40, now - 1, "alert", "person")
        self.reviews = [r for r in self.reviews if r["id"] != "sim-alert"]
        self.reviews.insert(0, review)
        return review

    async def get_reviews(self, message: dict[str, Any]) -> str:
        cameras = set(message.get("cameras") or [c["id"] for c in self.cameras])
        severity = message.get("severity")
        after = message.get("after") or 0
        before = message.get("before") or math.inf
        limit = message.get("limit") or 100
        found = [
            r
            for r in self.reviews
            if r["camera"] in cameras
            and (not severity or r["severity"] == severity)
            and after <= r["start_time"] <= before
        ]
        return json.dumps(found[:limit])

    def gap(self) -> tuple[float, float] | None:
        """The local hour without recording, from the gap setting."""
        hours = int(self.settings.get("recording_gap_hours_ago") or 0)
        if hours <= 0:
            return None
        local = time.localtime(time.time() - hours * 3600)
        start = time.mktime((*local[:4], 0, 0, *local[6:]))
        return start, start + 3600

    async def recordings_get(self, camera: str, after: float, before: float) -> str:
        """Frigate's recording segments that overlap `after` to `before`."""
        gap = self.gap()
        latest = time.time() - 5
        segments = []
        start = after - after % SEGMENT_SECONDS
        while start < min(before, latest):
            end = min(start + SEGMENT_SECONDS, latest)
            if not gap or end <= gap[0] or start >= gap[1]:
                segments.append({"start_time": start, "end_time": end, "camera": camera})
            start += SEGMENT_SECONDS
        return json.dumps(segments)

    async def recordings_summary(self, camera: str, timezone: str) -> str:
        gap = self.gap()
        now = time.localtime()
        days = []
        for back in range(DAYS):
            day = time.localtime(time.time() - back * 86_400)
            last = now.tm_hour if back == 0 else 23
            hours = [h for h in range(last + 1)]
            if gap:
                missing = time.localtime(gap[0])
                if time.strftime("%Y-%m-%d", missing) == time.strftime("%Y-%m-%d", day):
                    hours.remove(missing.tm_hour)
            days.append(
                {
                    "day": time.strftime("%Y-%m-%d", day),
                    "events": 0,
                    "hours": [{"hour": str(h)} for h in hours],
                }
            )
        return json.dumps(days)

    # --- Media ------------------------------------------------------------

    async def vod_delay(self) -> None:
        # The real Frigate takes about 1.4 s for every VOD request (playlist,
        # init and each segment): it builds the mapping each time.
        await asyncio.sleep(self.settings["frigate_vod_ms"] / 1000)

    async def vod(self, path: str) -> Media:
        # <camera>/start/<s>/end/<e>/<file>
        parts = path.split("/")
        camera, start, end, file = parts[0], float(parts[2]), float(parts[4]), parts[5]
        folder = FOOTAGE / camera / "hls"
        await self.vod_delay()
        count = max(1, math.ceil((min(end, time.time()) - start) / SEGMENT_SECONDS))
        if file == "index.m3u8":
            lines = [
                "#EXTM3U",
                "#EXT-X-VERSION:7",
                f"#EXT-X-TARGETDURATION:{SEGMENT_SECONDS}",
                "#EXT-X-MEDIA-SEQUENCE:0",
                "#EXT-X-PLAYLIST-TYPE:VOD",
                '#EXT-X-MAP:URI="init.mp4"',
            ]
            for index in range(count):
                lines += [f"#EXTINF:{SEGMENT_SECONDS}.000,", f"seg-{index}.m4s"]
            lines.append("#EXT-X-ENDLIST")
            return Media(("\n".join(lines) + "\n").encode(), "application/vnd.apple.mpegurl")
        if file == "init.mp4":
            return Media((folder / "init.mp4").read_bytes(), "video/mp4")
        index = int(file.removeprefix("seg-").removesuffix(".m4s"))
        if index >= count:
            return Media(b"", "text/plain", 404)
        # The loop segment for this wall-clock time, moved to its place in
        # this recording.
        loop = (int(start // SEGMENT_SECONDS) + index) % LOOP_SEGMENTS
        segment = (folder / f"seg-{loop}.m4s").read_bytes()
        scale = mp4.timescale((folder / "init.mp4").read_bytes())
        return Media(mp4.shift(segment, (index - loop) * SEGMENT_SECONDS * scale), "video/mp4")

    async def clip(self, camera: str, start: float, end: float) -> Media:
        """The recording from `start` to `end` (epoch seconds) as one MP4. As
        Frigate does, it copies the video without a new encode, so the cut
        starts at a keyframe (each second in the fake footage)."""
        await self.vod_delay()
        gap = self.gap()
        if gap and gap[0] <= start and end <= gap[1]:
            body = b'{"success": false, "message": "No recordings found"}'
            return Media(body, "application/json", 404)
        loop_seconds = LOOP_SEGMENTS * SEGMENT_SECONDS
        process = await asyncio.create_subprocess_exec(
            "ffmpeg", "-hide_banner", "-loglevel", "error",
            "-stream_loop", "-1", "-ss", f"{start % loop_seconds:.3f}",
            "-i", str(FOOTAGE / camera / "main.mp4"),
            "-t", f"{max(0.0, end - start):.3f}",
            "-c", "copy", "-movflags", "frag_keyframe+empty_moov", "-f", "mp4", "pipe:1",
            stdout=subprocess.PIPE,
        )  # fmt: skip
        data, _ = await process.communicate()
        if process.returncode:
            raise RuntimeError(f"ffmpeg could not cut the clip of {camera}")
        return Media(data, "video/mp4")

    async def still(self, camera: str) -> Media:
        return Media((FOOTAGE / camera / "still.jpg").read_bytes(), "image/jpeg")

    async def recording_still(self, camera: str, at: float, height: int) -> Media:
        """The recording's frame at `at` (epoch seconds), as Frigate's
        /api/<camera>/recordings/<time>/snapshot.jpg makes it."""
        await asyncio.sleep(self.settings["frigate_still_ms"] / 1000)
        loop_seconds = LOOP_SEGMENTS * SEGMENT_SECONDS
        process = await asyncio.create_subprocess_exec(
            "ffmpeg", "-hide_banner", "-loglevel", "error",
            "-ss", f"{at % loop_seconds:.3f}", "-i", str(FOOTAGE / camera / "main.mp4"),
            "-frames:v", "1", "-vf", f"scale=-2:{max(90, min(height, 2160))}",
            "-q:v", "4", "-f", "image2", "-c:v", "mjpeg", "pipe:1",
            stdout=subprocess.PIPE,
        )  # fmt: skip
        data, _ = await process.communicate()
        if process.returncode or not data:
            return Media(b"", "text/plain", 404)
        return Media(data, "image/jpeg")

    async def thumbnail(self, path: str) -> Media:
        # review/thumb-<camera>-<id>.jpg
        name = path.rsplit("/", 1)[-1].removeprefix("thumb-")
        camera = next(
            (c["id"] for c in self.cameras if name.startswith(c["id"] + "-")), self.cameras[0]["id"]
        )
        return await self.still(camera)


class RealFrigate:
    """A real Frigate, read-only: config, alerts, recordings, stills."""

    def __init__(self, host: str, settings: dict[str, Any]) -> None:
        self.http = f"http://{host}:5000"
        self.go2rtc_ws = f"ws://{host}:1984/api/ws"
        self.go2rtc_http = f"http://{host}:1984"
        self.settings = settings
        self.session: aiohttp.ClientSession | None = None
        self.config: dict[str, Any] = {}

    async def start(self, session: aiohttp.ClientSession) -> None:
        self.session = session
        async with session.get(f"{self.http}/api/config") as response:
            self.config = await response.json()

    def stop(self) -> None:
        pass

    def hub_cameras(self, instance_id: str) -> list[dict[str, Any]]:
        streams = set((self.config.get("go2rtc") or {}).get("streams") or {})
        cameras = []
        for name, camera in self.config["cameras"].items():
            if not camera.get("enabled", True):
                continue
            # As the integration does: the camera's own go2rtc stream (not
            # Frigate's "_live" transcode), and its "_sub" stream as fallback.
            live = (camera.get("live") or {}).get("streams") or {}
            main = name if name in streams else next(iter(live.values()), name)
            fallback = f"{name}_sub" if f"{name}_sub" in streams else live.get("Detect")
            cameras.append(
                {
                    "entity_id": f"camera.{name}",
                    "name": name.replace("_", " ").title(),
                    "frigate_name": name,
                    "instance_id": instance_id,
                    "stream": main,
                    "fallback_stream": fallback if fallback != main else None,
                    "talk": False,
                    "ptz": bool((camera.get("onvif") or {}).get("host")),
                }
            )
        return cameras

    def doorbell_camera(self) -> str:
        names = list(self.config["cameras"])
        return next((n for n in names if "door" in n), names[0])

    def new_review(self, kind: str, camera: str) -> dict[str, Any]:
        return FakeFrigate._review(
            "sim-alert",
            camera,
            time.time() - 3 if kind == "new" else time.time() - 40,
            None if kind == "new" else time.time() - 1,
            "alert",
            "person",
        )

    async def _get(self, url: str, params: dict[str, str] | None = None) -> Media:
        assert self.session
        async with self.session.get(url, params=params) as response:
            return Media(
                await response.read(),
                response.headers.get("Content-Type", "application/octet-stream"),
                response.status,
            )

    async def get_reviews(self, message: dict[str, Any]) -> str:
        params = {
            "cameras": ",".join(message.get("cameras") or []),
            "limit": str(message.get("limit", 100)),
        }
        for key in ("severity", "after", "before"):
            if message.get(key) is not None:
                params[key] = str(message[key])
        return (await self._get(f"{self.http}/api/review", params)).body.decode()

    async def recordings_get(self, camera: str, after: float, before: float) -> str:
        return (
            await self._get(
                f"{self.http}/api/{quote(camera)}/recordings",
                {"after": str(int(after)), "before": str(int(before))},
            )
        ).body.decode()

    async def recordings_summary(self, camera: str, timezone: str) -> str:
        return (
            await self._get(
                f"{self.http}/api/{quote(camera)}/recordings/summary", {"timezone": timezone}
            )
        ).body.decode()

    async def vod(self, path: str) -> Media:
        return await self._get(f"{self.http}/vod/{path}")

    async def clip(self, camera: str, start: float, end: float) -> Media:
        return await self._get(
            f"{self.http}/api/{camera}/start/{int(start)}/end/{int(end)}/clip.mp4"
        )

    async def still(self, camera: str) -> Media:
        return await self._get(f"{self.http}/api/{camera}/latest.jpg")

    async def recording_still(self, camera: str, at: float, height: int) -> Media:
        return await self._get(
            f"{self.http}/api/{camera}/recordings/{at:.3f}/snapshot.jpg", {"height": str(height)}
        )

    async def thumbnail(self, path: str) -> Media:
        return await self._get(f"{self.http}/clips/{path}")
