// The simulator page: the real card with a fake `hass` that talks to
// sim/server.py, a control panel for network faults and scenarios, and
// timings that an automated run can read from `window.sim`.

import "../src/card";
import type { HassEntity, HomeAssistant } from "../src/ha-types";
import "./ha-root";

interface Pending {
  resolve(value: unknown): void;
  reject(error: unknown): void;
}

// Close to home-assistant-js-websocket: calls while the socket is down
// reject with 3 (connection lost), the socket reconnects with a backoff, and
// subscriptions are sent again after a reconnect.
class FakeConnection {
  private ws?: WebSocket;
  private nextId = 1;
  private readonly pending = new Map<number, Pending>();
  private readonly subscriptions = new Map<number, { message: Record<string, unknown>; callback(event: unknown): void }>();
  private ready?: Promise<void>;
  private attempt = 0;

  constructor(private readonly onStates: (states: HassEntity[]) => void, private readonly onState: (state: HassEntity) => void) {}

  connect(): Promise<void> {
    this.ready = new Promise((resolve) => {
      const ws = new WebSocket(`${location.origin.replace(/^http/, "ws")}/sim/ws`);
      ws.onopen = () => {
        this.ws = ws;
        this.attempt = 0;
        status(`Home Assistant connected`);
        void this.call<HassEntity[]>({ type: "sim/states" }, true).then((states) => this.onStates(states));
        const old = [...this.subscriptions.entries()];
        this.subscriptions.clear();
        for (const [, sub] of old) void this.subscribeMessage(sub.callback, sub.message);
        resolve();
      };
      ws.onmessage = (event) => this.onMessage(JSON.parse(event.data as string));
      ws.onclose = () => {
        if (this.ws === ws) status("Home Assistant connection lost");
        this.ws = undefined;
        for (const [, pending] of this.pending) pending.reject(3);
        this.pending.clear();
        const wait = Math.min(30_000, 1000 * 2 ** this.attempt++);
        setTimeout(() => void this.connect(), wait);
      };
    });
    return this.ready;
  }

  private stateSubscription = 0;

  private onMessage(message: { id: number; type: string; success?: boolean; result?: unknown; error?: unknown; event?: unknown }): void {
    if (message.type === "event") {
      if (message.id === this.stateSubscription) {
        this.onState((message.event as { state: HassEntity }).state);
        return;
      }
      this.subscriptions.get(message.id)?.callback(message.event);
      return;
    }
    const pending = this.pending.get(message.id);
    if (!pending) return;
    this.pending.delete(message.id);
    if (message.success) pending.resolve(message.result);
    else pending.reject(message.error);
  }

  call<T>(message: Record<string, unknown>, isStates = false): Promise<T> {
    const ws = this.ws;
    if (!ws || ws.readyState !== WebSocket.OPEN) return Promise.reject(3);
    const id = this.nextId++;
    if (isStates) this.stateSubscription = id;
    return new Promise<T>((resolve, reject) => {
      this.pending.set(id, { resolve: resolve as (value: unknown) => void, reject });
      ws.send(JSON.stringify({ ...message, id }));
    });
  }

  async subscribeMessage<T>(callback: (message: T) => void, message: Record<string, unknown>): Promise<() => Promise<void>> {
    const ws = this.ws;
    if (!ws) throw 3;
    const id = this.nextId;
    this.subscriptions.set(id, { message, callback: callback as (event: unknown) => void });
    await this.call(message);
    return async () => {
      this.subscriptions.delete(id);
      await this.call({ type: "unsubscribe_events", subscription: id }).catch(() => undefined);
    };
  }
}

const statesById: Record<string, HassEntity> = {};
const connection = new FakeConnection(
  (states) => {
    for (const state of states) statesById[state.entity_id] = state;
    publish();
  },
  (state) => {
    statesById[state.entity_id] = state;
    publish();
  },
);

function makeHass(): HomeAssistant {
  return {
    states: { ...statesById },
    user: { id: "sim-user" },
    connection,
    callWS: <T>(message: Record<string, unknown>) => connection.call<T>(message),
    callService: (domain, service, data) =>
      connection.call({ type: "call_service", domain, service, service_data: data ?? {} }),
    hassUrl: (path = "") => `${location.origin}${path}`,
  };
}

const card = document.createElement("camera-hub-card") as HTMLElement & {
  hass?: HomeAssistant;
  setConfig(config: Record<string, unknown>): void;
};
card.setConfig({ type: "custom:camera-hub-card" });

// Home Assistant gives the card a new hass object for every state change.
function publish(): void {
  card.hass = makeHass();
}

function status(text: string): void {
  log(text);
}

// --- Timings ----------------------------------------------------------------

interface Timing {
  what: string;
  ms: number;
  detail?: string;
  at: number;
}

const timings: Timing[] = [];

function log(text: string): void {
  const line = document.createElement("div");
  line.textContent = `${new Date().toLocaleTimeString()} ${text}`;
  document.querySelector("#log")?.prepend(line);
}

function record(what: string, ms: number, detail?: string): void {
  timings.push({ what, ms: Math.round(ms), detail, at: Date.now() });
  log(`${what}: ${Math.round(ms)} ms${detail ? ` (${detail})` : ""}`);
}

// Elements inside the card's shadow roots.
function find<T extends Element>(selector: string, root: ParentNode = document): T | undefined {
  const direct = root.querySelector<T>(selector);
  if (direct) return direct;
  for (const element of root.querySelectorAll("*")) {
    const shadow = (element as HTMLElement).shadowRoot;
    if (shadow) {
      const found = find<T>(selector, shadow);
      if (found) return found;
    }
  }
  return undefined;
}

type MainViewInternals = HTMLElement & {
  statuses: Array<{ state: string; mode?: string }>;
  shown: number;
  target: number;
  seek?: { time: number; phase: string };
  still?: { time: number };
  playback?: unknown;
};

async function waitFor(check: () => boolean, timeoutMs = 30_000): Promise<boolean> {
  const start = performance.now();
  while (performance.now() - start < timeoutMs) {
    if (check()) return true;
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  return false;
}

function mainView(): MainViewInternals | undefined {
  return find<MainViewInternals>("camera-hub-main-view");
}

function livePlaying(): boolean {
  const view = mainView();
  return Boolean(view && !view.playback && view.shown === view.target && view.statuses[view.target]?.state === "playing");
}

// Time from a tap on each camera tile until its live video plays.
async function switchAll(): Promise<Timing[]> {
  const tiles = [...(find<HTMLElement>("camera-hub-tile-rail")?.shadowRoot?.querySelectorAll<HTMLElement>(".tile") ?? [])];
  const results: Timing[] = [];
  for (const tile of tiles) {
    const start = performance.now();
    tile.click();
    await new Promise((resolve) => setTimeout(resolve, 30));
    const ok = await waitFor(livePlaying);
    const view = mainView();
    record(`switch ${tile.textContent?.trim()}`, performance.now() - start, ok ? view?.statuses[view.target]?.mode : "timed out");
    results.push(timings.at(-1)!);
    await new Promise((resolve) => setTimeout(resolve, 800));
  }
  return results;
}

// Rewinds the main camera `minutesAgo` and measures until the still of that
// time shows, and until the recording plays.
async function rewind(minutesAgo = 10): Promise<Timing> {
  const view = mainView() as MainViewInternals & { playRecording(time: number): void };
  const time = Math.round(Date.now() / 1000 - minutesAgo * 60);
  const start = performance.now();
  view.playRecording(time);
  const stillShown = () => {
    const img = view.shadowRoot!.querySelector<HTMLImageElement>("img.still.on");
    return Boolean(img?.complete && img.naturalWidth > 0 && view.still?.time === time);
  };
  const done = () => view.seek?.phase === "playing" || view.seek?.phase === "failed" || view.seek?.phase === "undecodable";
  const still = await waitFor(() => stillShown() || done());
  record(`still ${minutesAgo} min`, performance.now() - start, still ? (stillShown() ? "shown" : view.seek?.phase) : "timed out");
  const ok = await waitFor(done);
  record(`rewind ${minutesAgo} min`, performance.now() - start, ok ? view.seek?.phase : "timed out");
  return timings.at(-1)!;
}

// Opens the newest finished alert and measures until its clip plays.
async function openClip(): Promise<Timing | undefined> {
  const clip = find<HTMLElement>("camera-hub-clips-strip")?.shadowRoot?.querySelector<HTMLElement>(".clip, .row");
  if (!clip) return undefined;
  // Start from live, so a recording that already plays does not count.
  (mainView() as MainViewInternals & { goLive(): void }).goLive();
  await waitFor(livePlaying, 15_000);
  const phone = Boolean(clip.matches(".row"));
  const start = performance.now();
  clip.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
  clip.click();
  const ok = await waitFor(() => {
    const modal = find<HTMLElement & { playing: boolean; vodState: string }>("camera-hub-clip-modal");
    if (!phone) return Boolean(modal && (modal.playing || modal.vodState === "error"));
    const view = mainView();
    return Boolean(view?.playback && (view.seek?.phase === "playing" || view.seek?.phase === "failed" || view.seek?.phase === "undecodable"));
  });
  record("open clip", performance.now() - start, ok ? "playing" : "timed out");
  return timings.at(-1)!;
}

async function control(body: Record<string, unknown>): Promise<Record<string, unknown>> {
  const response = await fetch("/sim/control", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return (await response.json()) as Record<string, unknown>;
}

// Rings the doorbell and measures until the doorbell video plays.
async function ring(): Promise<Timing> {
  const start = performance.now();
  await control({ action: "ring" });
  const ok = await waitFor(() => {
    const overlay = find<HTMLElement & { status: { state: string } }>("camera-hub-doorbell-overlay");
    return overlay?.status.state === "playing";
  });
  record("doorbell video", performance.now() - start, ok ? "playing" : "timed out");
  return timings.at(-1)!;
}

const PROFILES: Record<string, Record<string, unknown>> = {
  "Wired": { latency_ms: 0, jitter_ms: 0, bandwidth_kbps: 0, http_error_rate: 0, stream_drop_after_s: 0, ha_latency_ms: 0, failing_ha_calls: "" },
  "Good Wi-Fi": { latency_ms: 15, jitter_ms: 10, bandwidth_kbps: 40_000, http_error_rate: 0, ha_latency_ms: 10 },
  "Tablet Wi-Fi": { latency_ms: 40, jitter_ms: 40, bandwidth_kbps: 8_000, http_error_rate: 0, ha_latency_ms: 30 },
  "Weak Wi-Fi": { latency_ms: 150, jitter_ms: 150, bandwidth_kbps: 2_500, http_error_rate: 0.03, ha_latency_ms: 120 },
  "Mobile data": { latency_ms: 90, jitter_ms: 60, bandwidth_kbps: 5_000, http_error_rate: 0.01, ha_latency_ms: 80 },
};

declare global {
  interface Window {
    sim: unknown;
  }
}

window.sim = { switchAll, rewind, openClip, ring, control, timings, profiles: PROFILES, clear: () => (timings.length = 0) };

function panel(): void {
  const host = document.querySelector("#panel")!;
  const button = (label: string, action: () => unknown) => {
    const element = document.createElement("button");
    element.textContent = label;
    element.onclick = () => void action();
    return element;
  };
  const row = (title: string, ...children: HTMLElement[]) => {
    const element = document.createElement("div");
    element.className = "row";
    const heading = document.createElement("span");
    heading.textContent = title;
    element.append(heading, ...children);
    host.append(element);
  };
  row("Network", ...Object.entries(PROFILES).map(([name, settings]) => button(name, async () => {
    await control({ settings });
    log(`network: ${name}`);
  })));
  const undecodable = document.createElement("input");
  undecodable.placeholder = "regex, e.g. ^(?!.*_sub$)";
  undecodable.onchange = () => void control({ settings: { undecodable_streams: undecodable.value } });
  row("Undecodable streams", undecodable);
  const gap = document.createElement("input");
  gap.type = "number";
  gap.min = "0";
  gap.placeholder = "0";
  gap.onchange = () => void control({ settings: { recording_gap_hours_ago: Number(gap.value) || 0 } });
  row("No recording in the hour, hours ago", gap);
  row(
    "Faults",
    button("Drop streams", () => control({ action: "drop_streams" })),
    button("Streams drop every 20 s", () => control({ settings: { stream_drop_after_s: 20 } })),
    button("HA down 5 s", () => control({ action: "drop_ha", seconds: 5 })),
    button("10 % failed requests", () => control({ settings: { http_error_rate: 0.1 } })),
    button("HA calls fail (PTZ, pause, timeline)", () =>
      control({ settings: { failing_ha_calls: "frigate\\.ptz$|camera_hub\\.(pause|resume)_zone|frigate/recordings/summary" } }),
    ),
  );
  row(
    "Scenarios",
    button("Ring", ring),
    button("Person at door", () => control({ action: "ring", trigger: "person" })),
    button("End ring", () => control({ action: "end_ring" })),
    button("Alert starts", () => control({ action: "alert_start" })),
    button("Alert ends", () => control({ action: "alert_end" })),
  );
  row(
    "Measure",
    button("Switch all cameras", switchAll),
    button("Rewind 10 min", () => rewind(10)),
    button("Rewind 3 h", () => rewind(180)),
    button("Open newest clip", openClip),
  );
}

// Inside a stand-in for Home Assistant's dashboard frame, so the card finds
// a header as it does in Home Assistant.
const frame = document.createElement("hui-root");
frame.append(card);
document.querySelector("#card")!.append(frame);
panel();
void connection.connect();
