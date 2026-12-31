# Camera Hub

A Home Assistant integration for [Frigate](https://frigate.video) cameras. It gives
you one dashboard card for a wall tablet or a phone, and it sends the phone
notifications for Frigate's person alerts.

![The card on a tablet: the live view, the camera tiles and the recent alerts](docs/images/tablet.jpg)

**The card:**
- A large live view and a tile for every camera. A tap on a tile shows that
  camera in the large view.
- Recent alerts with filters. A tap plays the clip in a large player.
- Timeline: a vertical timeline of all the camera's recordings, with its alerts
  and detections marked. Scroll it to look for activity; scrolling does not
  change the video. Tap a time or a mark to play from there: the play line
  moves to that time at once, and a still of the recording at that time
  shows with "Loading" and the time until the video plays. Drag the red play
  line to see stills along the way; the video plays from where you let go.
  On a device that cannot decode the recordings (for example an older
  tablet and 2304x1296 recordings), the still stays with a message, and a
  tap on another time shows its still, so the recordings can be browsed as
  pictures. The day buttons scroll to a day. On a tablet the
  timeline replaces the tiles; the timeline button (a clock) under the video
  opens it, and "Close" above it shows the tiles again.
- Live video plays the camera's main stream. If a device cannot decode it
  (for example an older tablet and a 2304x1296 stream), the card plays the
  camera's detect stream instead. Web views without MSE and WebRTC (for
  example the Home Assistant app for macOS) play Home Assistant's own HLS
  stream, which starts slower and runs a few seconds behind live.
- Push to talk (hold the microphone button), and pan and tilt.
- Zoom into the picture: pinch on a touch screen, ctrl and the scroll wheel
  or a double click with a mouse. Drag to move the zoomed picture; a double
  tap returns to the full picture. Zoom works in the live view, in rewind,
  in the clip player and on the doorbell screen.
- Save a picture of the frame on screen, at the camera's full resolution.
  A phone opens the share sheet; other devices download a JPEG.
- Clips: record one from the live view, or cut one from a recording. The
  record button starts a recording and shows its length; tap it again to
  stop. A recording stops by itself at 15 minutes, the longest clip, and
  warns in its last minute. Frigate then needs about 15 seconds to write the
  last part; the clip editor shows a countdown and then opens on the
  timeline. In rewind, the scissors button opens the editor with 30 seconds
  around the play position (10 before, 20 after).
- The clip editor shows the clip as a range on the timeline, with a Start
  and an End handle to drag. While a handle moves, the video shows the still
  of the recording at its time; when it is let go, the video goes there (a
  device that cannot decode the recording keeps the still). The editor shows
  the start, the end and the length, has buttons that move each handle by
  5 seconds, Preview (plays the clip, where the device can play it), Save and
  Cancel. A clip is 5 seconds to 15 minutes long and ends 15 seconds before
  live at the latest. The editor says which parts of the range Frigate has
  no recording of; Save saves the recorded part, and fails with a clear
  message when there is none. Each camera keeps its own clip: a camera
  change or the record button does not drop a clip that is not saved.
- Saving a clip: in the Home Assistant app and on a computer, the browser
  downloads the signed link itself (the app's download manager shows the
  progress), and the toast says "Download started". A phone's browser that
  can share videos downloads clips of up to about 3 minutes into memory,
  with their progress, and opens the share sheet; longer clips download as
  links. The clip player's download button saves the alert's clip the same
  way.
- Pin cameras with the pin button on a tile or under the video. Two or more
  pinned cameras play together in a grid, each on its detect stream unless
  its cell is wider than 960 px. A tap on a cell shows that camera alone;
  the "Pinned" tile shows the grid. A new pin does not open the grid: a pin
  from a tile shows that camera, and a message says where the pinned
  cameras show together. A pin while the grid shows adds a cell to it.
  Each device remembers its pins.
- The card returns to the pinned cameras (or, without pins, to its default
  camera) when nobody touches it.
- Pauses of the notifications, per zone. On a tablet they open from the
  "Phone alerts" button next to the recent alerts.
- Small buttons at the top right of the video: on a tablet, hide or show the
  camera tiles and the recent alerts (the button is blue while the part
  shows; each device remembers it); on every device, "Full screen" at the
  right end.
- Full screen shows only the video of the camera (or the pinned grid) with
  its controls: no tiles, no alerts, no Home Assistant header or sidebar.
  The browser's fullscreen is used where it is available; on an iPhone and
  in some web views the video covers the page instead. Escape, the exit
  button at the same place, or the browser leaving fullscreen shows the
  card again. Zoom, the controls and the messages work there too.
- On a phone, turning it to landscape shows the video full screen, and
  turning it back to portrait shows the card again. A full screen from the
  button stays when the phone turns. Entering or leaving full screen, with
  the button or a turn, keeps the video playing: live does not connect
  again, and a recording plays on. The name and the buttons over the video
  keep clear of the screen's edges and a notch.
- "Cast" (with a Google Cast device in Home Assistant's Cast integration):
  choose the TV, tick the cameras and mark one "Live", then "Cast" shows
  this dashboard view on the TV with only those cameras. A Chromecast plays
  one video at a time, so the live camera plays large and the others show
  as stills (refreshed every 10 seconds); one camera alone fills the TV.
  While the TV casts, the button is "Update TV": the TV follows the new
  choice without a new cast. "Stop casting" closes it. Home Assistant keeps
  one camera list for the TV. Only an administrator can cast. When the
  doorbell rings, the TV shows the doorbell camera live.
- A doorbell screen over every card when the doorbell rings or a person comes
  to the door.

| Rewind | Pinned cameras | Doorbell |
|---|---|---|
| ![Rewind: a recording plays, with the timeline of the day at the right](docs/images/rewind.jpg) | ![Four pinned cameras in a grid](docs/images/pinned-grid.jpg) | ![The doorbell screen after a ring](docs/images/doorbell.jpg) |

On a phone (a card narrower than 700 px) the video and the tabs stay at the
top, under Home Assistant's header, with the controls under the video. The
tabs switch between the cameras, a list of alerts grouped by day, the
timeline, and the pauses. A tap on an alert plays it in the video at the top.

<img src="docs/images/phone.jpg" alt="The card on a phone: the video and its controls at the top, the camera tabs under them" width="300">

The screenshots come from the [simulator](sim/README.md), with stock footage
from Pexels.

**The integration:** one phone notification per burst of person alerts in a
zone. The phone updates that notification in place instead of alerting again.

**Status:** early development (0.x). Expect changes between versions.

## Requirements

- Home Assistant 2026.10 or later
- The [Frigate integration](https://github.com/blakeblackshear/frigate-hass-integration)
  (tested with 5.15) and Frigate 0.18
- MQTT, set up in Home Assistant
- For push to talk: Home Assistant over HTTPS (for example Home Assistant Cloud)

## Install

1. In Home Assistant, open **Settings** > **Marketplace** and add this repository
   as a custom repository (category: integration).
2. Install **Camera Hub** and restart Home Assistant.
3. Open **Settings** > **Devices & services** > **Add integration** > **Camera Hub**.
   Select your Frigate cameras and the default camera.
4. Add the card to a dashboard, for example as the only card of a panel view:

   ```yaml
   type: custom:camera-hub-card
   ```

   Optional: `main_camera: camera.porch` shows another default camera on this card.

The integration loads the card on every dashboard. It also keeps the card in
the dashboard resources, which Home Assistant Cast loads. With dashboard
resources in YAML mode, add the resource that the log gives at start-up.
After an update, a card that a browser or app cached reloads the page once by
itself.

## Settings

Open **Settings** > **Devices & services** > **Camera Hub** > **Configure**.

| Step | What you set |
|---|---|
| **Cameras** | The cameras the card shows. The default camera. After how many seconds without a touch the main view shows the default camera again (0 turns this off). |
| **Zones** | Groups of cameras that share notifications and pauses. Each zone has a name, its cameras, its priority cameras, and whether it sends notifications. |
| **Notifications** | The delivery (off, shadow or live), the notify services that get the notifications, the dashboard path, the quiet window, and the recognised faces. |
| **Doorbell** | The doorbell camera, the doorbell button sensors, the person-at-the-door sensors, the person cooldown, and a wall tablet to wake. |

### Notifications

Camera Hub listens to Frigate's `reviews` MQTT topic. A Frigate alert counts when:
- it is about a person,
- it comes from a camera in a zone that sends notifications,
- that zone is not paused, and
- it is not only a recognised face of someone who is at home. You map Frigate
  face names to person entities in the Notifications step.

The alerts of a zone form a burst. Each counted alert keeps the burst going for
the quiet window (3 minutes by default). A burst is one notification: every
update of it has the same tag, so the phone updates the notification in place.
The notification shows the camera that saw the person last, but a priority
camera, for example a doorbell, keeps the notification over the zone's other
cameras.

Each notification has buttons to view the clip, to view the snapshot, and to
pause the zone for 30 minutes. Set **Camera Hub dashboard path** to the
dashboard view with the card, for example `/lovelace/cameras`: the clip then
plays in the card, and the snapshot shows over it. Without a path the buttons
open Frigate's files, and the Android app shows a connection error over them.

**Shadow delivery** decides as live delivery does, but sends nothing. It fires
a `camera_hub_decision` event for each decision. Use it to compare Camera Hub
with your current notification setup before you switch to live. The
diagnostics also list the last 50 decisions.

### Doorbell

- A press on a doorbell button sensor always shows the doorbell on every Camera
  Hub card.
- A person-at-the-door sensor shows it only when none is showing, the last one
  is longer ago than the cooldown, and the zone of the doorbell camera is not
  paused. So a pause of that zone also stops these takeovers; a ring still shows.
- The card closes the doorbell after 60 seconds without a touch, and never while
  someone talks.

With a wall tablet that runs the Home Assistant Companion app on Android, Camera
Hub turns its screen on, and the card opens the dashboard path you set inside the
running app, without a reload. The app must stay open (for example as the home
app), signed in as the user that registered the tablet's app.

## Entities and services

| Entity | |
|---|---|
| `switch.camera_hub_<zone>_alerts` | On while the zone's notifications are on. Off pauses the zone for 30 minutes. |
| `sensor.camera_hub_<zone>_paused_until` | When the zone's pause ends. |
| `binary_sensor.camera_hub_doorbell` | On while the doorbell shows. Its attributes say what started it and when. |
| `event.camera_hub_doorbell` | Fires `ring` or `person`, for your automations. |

| Service | |
|---|---|
| `camera_hub.pause_zone` | Pause a zone, or `all`, for some minutes. |
| `camera_hub.resume_zone` | End the pause of a zone, or of `all`. |
| `camera_hub.dismiss_doorbell` | Close the doorbell on every card. |
| `camera_hub.test_doorbell` | Show the doorbell as if it rang. |

## How video works

The card plays each camera's go2rtc restream from Frigate through the Frigate
integration's proxy in Home Assistant, so it also works away from home.

- **Live video:** MSE first. MSE starts as fast as WebRTC and also plays
  high-level H.264 streams (for example 2960x1668 at level 5.0) that browsers
  often do not decode over WebRTC. WebRTC is the second choice, with the ICE
  servers that Home Assistant provides (with Home Assistant Cloud these include
  TURN relays). A mode that shows no picture within 6 seconds makes the card try
  the other one. While a stream connects, the main view shows the camera's
  latest still.
- **Recordings and clips:** played from Frigate's HLS playlists by a small fMP4
  player in the card. It loads only the segments near the play position. The
  segment at a new position downloads first and alone (a segment is a few
  megabytes, and two downloads at once share the bandwidth); the next one
  downloads after it is in the player. A seek to another part stops the
  downloads that are no longer needed. Frigate takes more than a second for
  each recording request, so a touch on an alert or on the timeline starts
  the downloads before the player asks for them, the next touch stops them,
  and recent downloads stay in memory for a minute. The still of a time comes
  from Frigate's recording snapshot through Camera Hub's own proxy
  (`/api/camera_hub/recording_still/...`), as the Frigate integration has no
  proxy for it.
- **Saved clips:** Frigate cuts the MP4 from its recordings
  (`/api/frigate/<instance>/recording/<camera>/start/<s>/end/<e>`, signed).
  Before that, the Frigate integration's `frigate/recordings/get` lists the
  recording segments of the range, a small request, so a range without
  recording fails at once. The Home Assistant app is told apart by the
  `Home Assistant/<version>` that it adds to the user agent; its Android
  WebView hands an http link to the system's download manager, but reads a
  `blob:` link into memory, which a long clip on the wall tablet would not
  survive.
- **Streams a device cannot decode:** after two decode failures of a stream,
  the device plays the camera's detect stream and remembers that for 7 days,
  so it does not try the main stream again at each start.
- **Push to talk:** a separate send-only WebRTC connection to the camera's go2rtc
  backchannel, so the video keeps playing. Camera Hub offers talk for cameras
  whose stream has a `backchannel=1` source in Frigate's go2rtc config, and pan
  and tilt for cameras with ONVIF in Frigate's config.

## Logs

The card writes what it does to the browser console, with the prefix
`Camera Hub`. It also sends its warnings and errors to the Home Assistant log,
with the user and the browser, so a failure on a wall tablet or a phone shows
in **Settings › System › Logs** (logger `custom_components.camera_hub.card`).
A repeated message is sent at most once a minute.

For more detail in the console of one device, run
`localStorage.setItem("camera-hub-debug", "1")` there and reload.

## Development

Frontend (needs [Bun](https://bun.sh)):

```sh
cd frontend
bun install
bun run typecheck
bun test
bun run build   # writes custom_components/camera_hub/frontend/camera-hub-card.js
```

Integration tests (Python 3.14):

```sh
python3.14 -m venv .venv
.venv/bin/pip install -r requirements_test.txt
.venv/bin/ruff check . && .venv/bin/pytest
```

To test the card without real cameras, run the simulator: a fake Home
Assistant and a fake Frigate with royalty-free stock footage, with controls
for slow and failing networks, the doorbell, and alerts. See
[sim/README.md](sim/README.md).

The built card is committed, so the repository installs without a build step.
CI fails if the committed bundle does not match the source.
