"""Makes the simulator's fake footage with ffmpeg, so tests never use real
camera pictures.

Each fake camera (sim/cameras.json) shows a royalty-free stock clip from
Pexels (free to use, no attribution needed: https://www.pexels.com/license/).
The clips are downloaded here, not kept in the repository. With --pattern,
or for a camera without a clip, a generated test pattern is used instead.

For each camera it writes to sim/footage/<camera>/:
- main.mp4, sub.mp4: 60-second loops at the camera's size and frame rate,
  that go2rtc plays as the live main and sub streams,
- hls/: main.mp4 cut into a 10-second fMP4 HLS (init.mp4, seg-N.m4s), from
  which the server builds recordings for any time,
- still.jpg: the camera still and alert thumbnail.

Usage: python3 sim/footage.py   (again with --force to rebuild, --pattern for
test patterns)
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
import subprocess
import urllib.request

HERE = Path(__file__).parent
OUT = HERE / "footage"
SOURCES = OUT / "_pexels"
LOOP_SECONDS = 60
SEGMENT_SECONDS = 10


def ffmpeg(*args: str) -> None:
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *args], check=True)


def download(pexels_id: int) -> Path:
    """The clip's original file from Pexels, downloaded once."""
    path = SOURCES / f"{pexels_id}.mp4"
    if not path.exists():
        SOURCES.mkdir(parents=True, exist_ok=True)
        request = urllib.request.Request(
            f"https://www.pexels.com/download/video/{pexels_id}/",
            headers={"User-Agent": "Mozilla/5.0"},
        )
        print(f"Downloading Pexels clip {pexels_id}")
        partial = path.with_suffix(".part")
        with urllib.request.urlopen(request, timeout=120) as response, partial.open("wb") as file:
            while chunk := response.read(1 << 20):
                file.write(chunk)
        partial.rename(path)
    return path


def source(camera: dict, use_pattern: bool) -> list[str]:
    """ffmpeg input arguments for the camera's picture, at its main size and
    frame rate, repeated without end."""
    width, height = camera["main"]
    fps = camera["fps"]
    clip = camera.get("clip")
    if clip and not use_pattern:
        start = ["-ss", str(clip["start"])] if "start" in clip else []
        # Fill the frame, cut the edges that do not fit.
        fit = (
            f"scale={width}:{height}:force_original_aspect_ratio=increase,"
            f"crop={width}:{height},fps={fps},setsar=1"
        )
        return [
            "-stream_loop",
            "-1",
            *start,
            "-i",
            str(download(clip["pexels"])),
            "-an",
            "-vf",
            fit,
        ]
    # A test pattern with a moving box, so motion and frame drops are visible.
    pattern = (
        f"testsrc2=size={width}x{height}:rate={fps},hue=h={camera['hue']},"
        f"drawbox=x='mod(t*{width // 8},{width})':y={height // 3}:"
        f"w={width // 10}:h={height // 4}:color=white@0.8:t=fill"
    )
    return ["-f", "lavfi", "-i", pattern]


def build(camera: dict, force: bool, use_pattern: bool) -> None:
    folder = OUT / camera["id"]
    if (folder / "still.jpg").exists() and not force:
        return
    (folder / "hls").mkdir(parents=True, exist_ok=True)
    fps = camera["fps"]
    ffmpeg(
        *source(camera, use_pattern),
        "-t",
        str(LOOP_SECONDS),
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-profile:v",
        "high",
        # No B-frames, as from a real camera: go2rtc sends frames in decode
        # order, and the browser drops B-frames that come out of order.
        "-bf",
        "0",
        "-level:v",
        camera.get("level", "4.1"),
        "-pix_fmt",
        "yuv420p",
        "-g",
        str(fps),
        "-keyint_min",
        str(fps),
        "-sc_threshold",
        "0",
        "-b:v",
        camera.get("bitrate", "2M"),
        "-movflags",
        "+faststart",
        str(folder / "main.mp4"),
    )
    sub_width, sub_height = camera["sub"]
    ffmpeg(
        "-i",
        str(folder / "main.mp4"),
        "-vf",
        f"scale={sub_width}:{sub_height}",
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-profile:v",
        "main",
        "-bf",
        "0",
        "-pix_fmt",
        "yuv420p",
        "-g",
        str(fps),
        "-keyint_min",
        str(fps),
        "-sc_threshold",
        "0",
        "-b:v",
        "400k",
        str(folder / "sub.mp4"),
    )
    ffmpeg(
        "-i",
        str(folder / "main.mp4"),
        "-c",
        "copy",
        "-f",
        "hls",
        "-hls_time",
        str(SEGMENT_SECONDS),
        "-hls_playlist_type",
        "vod",
        "-hls_segment_type",
        "fmp4",
        "-hls_fmp4_init_filename",
        "init.mp4",
        "-hls_segment_filename",
        str(folder / "hls" / "seg-%d.m4s"),
        str(folder / "hls" / "index.m3u8"),
    )
    ffmpeg(
        "-ss",
        "5",
        "-i",
        str(folder / "main.mp4"),
        "-frames:v",
        "1",
        "-vf",
        "scale=640:-2",
        "-q:v",
        "4",
        str(folder / "still.jpg"),
    )
    print(f"Made footage for {camera['id']}")


def main() -> None:
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    parser.add_argument("--force", action="store_true", help="make the footage again")
    parser.add_argument(
        "--pattern", action="store_true", help="test patterns instead of the stock clips"
    )
    args = parser.parse_args()
    for camera in json.loads((HERE / "cameras.json").read_text()):
        build(camera, args.force, args.pattern)


if __name__ == "__main__":
    main()
