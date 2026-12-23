"""The small part of the MP4 box format the fake recordings need: the track
timescale of an init segment, and moving an fMP4 segment in time.
"""

from __future__ import annotations

from collections.abc import Iterator
import struct

CONTAINERS = {b"moov", b"trak", b"mdia", b"moof", b"traf"}


def boxes(
    data: bytes | bytearray, start: int = 0, end: int | None = None
) -> Iterator[tuple[bytes, int, int]]:
    """(type, offset of the box, offset after the box) for each box."""
    end = len(data) if end is None else end
    offset = start
    while offset + 8 <= end:
        size, kind = struct.unpack_from(">I4s", data, offset)
        header = 8
        if size == 1:
            size = struct.unpack_from(">Q", data, offset + 8)[0]
            header = 16
        elif size == 0:
            size = end - offset
        yield kind, offset, offset + size
        if kind in CONTAINERS:
            yield from boxes(data, offset + header, offset + size)
        offset += size


def timescale(init: bytes) -> int:
    for kind, offset, _ in boxes(init):
        if kind == b"mdhd":
            version = init[offset + 8]
            return struct.unpack_from(">I", init, offset + 8 + 4 + (16 if version else 8))[0]
    raise ValueError("No mdhd box in the init segment")


def shift(segment: bytes, ticks: int) -> bytes:
    """The segment with every tfdt (decode time) moved by `ticks`."""
    data = bytearray(segment)
    for kind, offset, _ in boxes(data):
        if kind != b"tfdt":
            continue
        version = data[offset + 8]
        if version:
            value = struct.unpack_from(">Q", data, offset + 12)[0]
            struct.pack_into(">Q", data, offset + 12, value + ticks)
        else:
            value = struct.unpack_from(">I", data, offset + 12)[0]
            struct.pack_into(">I", data, offset + 12, value + ticks)
    return bytes(data)


def first_decode_time(segment: bytes) -> int:
    for kind, offset, _ in boxes(segment):
        if kind == b"tfdt":
            version = segment[offset + 8]
            return struct.unpack_from(">Q" if version else ">I", segment, offset + 12)[0]
    raise ValueError("No tfdt box in the segment")


def with_unknown_profile(init: bytes) -> bytes:
    """The init segment with an H.264 profile no browser plays (0xFF) in its
    avcC box, so the codec string the card checks is unsupported."""
    data = bytearray(init)
    at = data.find(b"avcC") - 4
    if at >= 0:
        data[at + 9] = 0xFF
    return bytes(data)
