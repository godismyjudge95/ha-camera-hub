# Camera Hub simulator

The simulator runs the card in a plain browser page against a fake Home
Assistant and a fake Frigate. Use it to test the card on slow or failing
networks, and to record screenshots and feature videos, without real cameras.

## Setup

You need the `.venv` of this repository (Python 3), Bun, ffmpeg, and go2rtc
in `sim/bin/go2rtc`. To install go2rtc there:
`GOBIN=$PWD/sim/bin go install github.com/AlexxIT/go2rtc@v1.9.9`.

```sh
.venv/bin/python sim/footage.py      # download the stock clips, make the footage
cd frontend && bun run sim:build     # build the card and the test page
.venv/bin/python sim/server.py       # serve http://localhost:8124/
```

`sim/server.py --frigate HOST` uses a real Frigate (read-only) instead of the
fake footage.

## Footage

Each fake camera in `sim/cameras.json` shows a royalty-free stock clip from
Pexels. The [Pexels license](https://www.pexels.com/license/) permits free use
without attribution, so the footage can go in the project README.
`footage.py` downloads the clips to `sim/footage/_pexels/` and makes the live
loops, the recordings and the stills in `sim/footage/<camera>/`. That folder
is not committed.

| Camera | Pexels clip |
| --- | --- |
| Nursery | [7918424](https://www.pexels.com/video/7918424/) |
| Front Doorbell | [6715794](https://www.pexels.com/video/6715794/) |
| Back Yard Garden | [9337776](https://www.pexels.com/video/9337776/) |
| Back Yard Play | [4483580](https://www.pexels.com/video/4483580/) |
| Back Porch | [6667244](https://www.pexels.com/video/6667244/) (from 5.5 s) |
| Garage | [18320892](https://www.pexels.com/video/18320892/) |
| Side Yard | [8083166](https://www.pexels.com/video/8083166/) |
| Front Yard | [5072388](https://www.pexels.com/video/5072388/) |

`footage.py --pattern` makes generated test patterns instead. Add `--force`
to make the footage again after a change.

## Control panel

The "Simulator" button opens the control panel. It sets latency, bandwidth,
failed requests, dropped streams, the delay of Frigate's recording server
(about 1.4 s for each request, as on the real server), and streams that the
browser cannot decode. A camera whose main stream cannot be decoded has
recordings the browser cannot play either, as on the wall tablet. The stills
of recordings (Camera Hub's `recording_still` proxy) are cut from the
footage with ffmpeg. "No recording in the hour, hours ago" takes the
recording of one local hour away (summary, segments and clips), to test a
clip of time without recording. It also rings the doorbell and starts or ends an alert.
The profiles (Wired, Good Wi-Fi, Tablet Wi-Fi, Weak Wi-Fi, Mobile data) set
several values together. Scripts use `POST /sim/control` and `window.sim`.

## Screenshots

The README screenshots in `docs/images/` come from the simulator in
agent-browser: 1280x800 for the tablet, 390x844 at scale 2 for the phone,
with the "Simulator" panel hidden. Headless Chrome reports the page as
hidden, and the card stops the video of hidden pages. Before the
screenshots, run this in the page, then tap a camera tile to restart the
main view:

```js
Object.defineProperty(document, "hidden", { get: () => false });
Object.defineProperty(document, "visibilityState", { get: () => "visible" });
document.dispatchEvent(new Event("visibilitychange"));
```

## Timings

`sim/measure.py` runs the scenarios (switch cameras, rewind, open a clip, ring
the doorbell) in agent-browser and prints the timings:

```sh
.venv/bin/python sim/measure.py --profile "Tablet Wi-Fi" --cpu 6
.venv/bin/python sim/measure.py --profile "Tablet Wi-Fi" --cpu 6 --build old
```
