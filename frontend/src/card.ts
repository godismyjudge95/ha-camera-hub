import { LitElement, type TemplateResult, css, html, nothing } from "lit";

import { type AlertLink, parseAlertLink, snapshotPath, withoutAlertLink } from "./alert-link";
import { ACTIVITY_EVENT, ActivityStore, type ActivityRequest, track } from "./activity";
import {
  type ClipState,
  ClipDrafts,
  IDLE,
  hasDraft,
  latestEnd,
  moveEdge,
  nudge,
  openAt,
  openRange,
  rangeOf,
  record,
  save,
  saveFailed,
  saved,
  stop,
} from "./clip";
import { type SavedClip, saveClip, savedClipMessage, savingLabel } from "./save";
import { type CastChoice, castingPlayers, getCastList, isCastReceiver } from "./api/cast";
import { waitForHubConfig } from "./api/ha";
import {
  ALERTS_COLLAPSED_KEY,
  PINNED_KEY,
  RAIL_COLLAPSED_KEY,
  readFlag,
  readList,
  writeFlag,
  writeList,
} from "./device-prefs";
import type { HomeAssistant, HubCamera, HubConfig, HubZone } from "./ha-types";
import { IdleTimer } from "./idle";
import { type PinView, homeView, pinnedCameras, togglePinView } from "./pins";
import { ReviewStore } from "./review-store";
import type { Review } from "./reviews";
import { tokens } from "./styles";
import "./ui/activity-layer";
import "./ui/camera-grid";
import "./ui/cast-dialog";
import "./ui/cast-screen";
import "./ui/clip-editor";
import type { ClipEdit } from "./ui/clip-editor";
import "./ui/clip-modal";
import "./ui/clips-strip";
import "./ui/doorbell-overlay";
import type { ClipRequest, MainView, PlaybackPosition } from "./ui/main-view";
import "./ui/main-view";
import "./ui/pause-bar";
import "./ui/snapshot-modal";
import "./ui/tile-rail";
import "./ui/vertical-timeline";
import type { ClipEdgeMove, TimelineClip } from "./ui/vertical-timeline";
import { type ViewAction, viewButtons } from "./ui/view-actions";
import { NORMAL, PHONE_MAX_WIDTH, type Screen, type ViewMode, videoMode, viewModeAfterTurn } from "./view-mode";
import { startDoorbellNavigator } from "./doorbell-navigator";
import { errorMessage } from "./errors";
import { trackHeaderHeight } from "./ha-header";
import { logger, setLogConnection } from "./log";
import { presignStreams } from "./player/go2rtc-socket";
import { prefetchRecording } from "./player/vod-cache";
import { signedUrls } from "./api/signed-urls";
import { clipPlaylistPath } from "./reviews";
import { defineElement } from "./define";

const log = logger("card");

declare const __CARD_VERSION__: string;

const SNAPSHOT_REFRESH_MS = 10_000;

type PhoneTab = "cameras" | "alerts" | "timeline" | "pause";
// An always-on screen keeps its picture still for hours. Moving the layout by
// a pixel or two now and then spreads the wear of static edges and text.
const SHIFT_MS = 2 * 60_000;

interface CardConfig {
  type: string;
  // Overrides the integration's default camera for this card.
  main_camera?: string;
}

type LoadState =
  | { state: "loading" }
  | { state: "ready"; config: HubConfig }
  | { state: "error"; message: string };

// After an update, a browser or app can still run the old card from its
// cache. A reload fetches the page that loads the new card. It runs at most
// once per version, so a cache that keeps the old card cannot cause a loop.
function reloadForNewVersion(version: string): boolean {
  const key = `camera-hub-reloaded-for-${version}`;
  try {
    if (sessionStorage.getItem(key)) {
      console.warn(`Camera Hub: the card is ${__CARD_VERSION__}, the integration is ${version}.`);
      return false;
    }
    sessionStorage.setItem(key, "1");
  } catch {
    return false;
  }
  location.reload();
  return true;
}

function currentScreen(): Screen {
  return { width: window.innerWidth, height: window.innerHeight, touch: matchMedia("(pointer: coarse)").matches };
}

export class CameraHubCard extends LitElement {
  static override properties = {
    hass: { attribute: false },
    load: { state: true },
    selected: { state: true },
    snapshotRefresh: { state: true },
    openClip: { state: true },
    openSnapshot: { state: true },
    reviewsRevision: { state: true },
    shift: { state: true },
    phone: { state: true },
    tab: { state: true },
    timelineOpen: { state: true },
    playbackPosition: { state: true },
    pinned: { state: true },
    gridOpen: { state: true },
    railCollapsed: { state: true },
    alertsCollapsed: { state: true },
    view: { state: true },
    pausesOpen: { state: true },
    castChoice: { state: true },
    castLoading: { state: true },
    activityRevision: { state: true },
    clipRevision: { state: true },
    clipNow: { state: true },
  };

  declare hass: HomeAssistant;
  declare load: LoadState;
  // Entity ids of the cameras pinned on this device (see pins.ts). Each
  // device remembers them.
  declare pinned: string[];
  // The main view shows the pinned cameras together. It needs two or more.
  declare gridOpen: boolean;
  // Tablet: the camera tiles are hidden, so the video gets the full width.
  // Each device remembers it.
  declare railCollapsed: boolean;
  // Tablet: the recent alerts are hidden, so the video gets more height.
  // Each device remembers it.
  declare alertsCollapsed: boolean;
  // The card in its dashboard, or only the video over the whole screen.
  declare view: ViewMode;
  // Tablet: the panel to pause phone notifications is open.
  declare pausesOpen: boolean;
  // The Cast dialog is open, with these cameras chosen. The card keeps the
  // choice: Lit sets the dialog's properties again on every render.
  declare castChoice: CastChoice | undefined;
  // The card reads the cameras of the TV that casts now.
  declare castLoading: boolean;
  // Changes when an activity toast changes, so the card renders again.
  declare activityRevision: number;
  // Changes when a camera's clip changes, so the card renders again.
  declare clipRevision: number;
  // The clock of running recordings (epoch seconds), each second.
  declare clipNow: number;
  // The camera in the main view.
  declare selected: string | undefined;
  // Changes every SNAPSHOT_REFRESH_MS while the page is visible, so the
  // camera stills load again.
  declare snapshotRefresh: number;
  // The alert playing in the clip player.
  declare openClip: Review | undefined;
  // The alert whose snapshot shows, from a notification's link.
  declare openSnapshot: AlertLink | undefined;
  // Changes when the alert list changes, so the card renders again.
  declare reviewsRevision: number;
  declare shift: [number, number];
  // The card is narrow, as on a phone: one column with tabs.
  declare phone: boolean;
  declare tab: PhoneTab;
  // On a tablet the timeline replaces the camera tiles while it is open.
  declare timelineOpen: boolean;
  // The time the main view shows and how far it is, or null when it is live.
  declare playbackPosition: PlaybackPosition;

  private cardConfig: CardConfig = { type: "custom:camera-hub-card" };
  // The card runs on a TV in Home Assistant Cast: it shows the cast cameras
  // only.
  private readonly receiver = isCastReceiver();
  private loadStarted = false;
  private loadGeneration = 0;
  private readonly idle = new IdleTimer(() => this.showHome());
  private snapshotTimer?: ReturnType<typeof setInterval>;
  private shiftTimer?: ReturnType<typeof setInterval>;
  private readonly reviewStore = new ReviewStore();
  private readonly activities = new ActivityStore(() => this.activityRevision++);
  // The clip of each camera, kept while the user looks at another camera.
  private readonly drafts = new ClipDrafts(() => this.clipRevision++);
  private clipTimer?: ReturnType<typeof setInterval>;
  // Cameras whose recordings this device could not decode: their clips have
  // no Preview.
  private readonly undecodable = new Set<string>();
  private stopHeaderTracking = () => {};
  private readonly resizeObserver = new ResizeObserver(([entry]) => {
    this.phone = entry.contentRect.width < PHONE_MAX_WIDTH;
  });

  constructor() {
    super();
    this.load = { state: "loading" };
    this.pinned = readList(PINNED_KEY);
    this.gridOpen = false;
    this.railCollapsed = readFlag(RAIL_COLLAPSED_KEY);
    this.alertsCollapsed = readFlag(ALERTS_COLLAPSED_KEY);
    this.view = NORMAL;
    this.pausesOpen = false;
    this.snapshotRefresh = Date.now();
    this.reviewsRevision = 0;
    this.shift = [0, 0];
    this.phone = false;
    this.tab = "cameras";
    this.timelineOpen = false;
    this.playbackPosition = null;
    this.castLoading = false;
    this.activityRevision = 0;
    this.clipRevision = 0;
    this.clipNow = Date.now() / 1000;
    // The work that the card's components start shows on this card only.
    this.addEventListener(ACTIVITY_EVENT, (event) => {
      event.stopPropagation();
      const request = (event as CustomEvent<ActivityRequest>).detail;
      request.handle = this.activities.start(request.label);
    });
    this.addEventListener("activity-dismiss", (event) => this.activities.dismiss((event as CustomEvent<number>).detail));
    this.reviewStore.onChange(() => this.reviewsRevision++);
    // Any touch on the card counts as activity, also on controls that stop
    // the event from bubbling further.
    this.addEventListener("pointerdown", () => this.idle.restart(), { capture: true });
    this.addEventListener("pin-toggle", (event) => this.togglePin((event as CustomEvent<string>).detail));
    this.addEventListener("camera-select", (event) => this.selectCamera((event as CustomEvent<string>).detail));
    this.addEventListener("grid-select", () => (this.gridOpen = true));
    this.addEventListener("clip-open", (event) => this.onClipOpen((event as CustomEvent<Review>).detail));
    this.addEventListener("clip-close", () => (this.openClip = undefined));
    this.addEventListener("snapshot-close", () => (this.openSnapshot = undefined));
    this.addEventListener("cast-close", () => (this.castChoice = undefined));
    this.addEventListener("cast-choose", (event) => (this.castChoice = (event as CustomEvent<CastChoice>).detail));
    this.addEventListener("clip-prepare", (event) => this.prepareClip((event as CustomEvent<Review>).detail));
    this.addEventListener("timeline-prepare", (event) => {
      this.mainView()?.prefetchRecording((event as CustomEvent<number>).detail);
    });
    // A phone opens the timeline with its tab.
    this.addEventListener("timeline-toggle", () => (this.timelineOpen = !this.timelineOpen));
    this.addEventListener("playback-position", (event) => {
      this.playbackPosition = (event as CustomEvent<PlaybackPosition>).detail;
      if (this.playbackPosition?.phase === "undecodable" && this.selected) this.undecodable.add(this.selected);
    });
    this.addEventListener("clip-request", (event) => this.onClipRequest((event as CustomEvent<ClipRequest>).detail));
    this.addEventListener("clip-edge", (event) => {
      this.onClipEdge((event as CustomEvent<ClipEdgeMove & { still: boolean }>).detail);
    });
    this.addEventListener("clip-edit", (event) => this.onClipEdit((event as CustomEvent<ClipEdit>).detail));
    this.addEventListener("timeline-seek", (event) => {
      const time = (event as CustomEvent<number | null>).detail;
      const main = this.renderRoot.querySelector<MainView>("camera-hub-main-view");
      if (time === null) main?.goLive();
      else main?.playRecording(time);
    });
    this.addEventListener("timeline-scrub", (event) => {
      const main = this.renderRoot.querySelector<MainView>("camera-hub-main-view");
      main?.previewRecording((event as CustomEvent<number>).detail);
    });
  }

  setConfig(config: CardConfig): void {
    this.cardConfig = config;
  }

  getCardSize(): number {
    return 8;
  }

  private readonly onVisibilityChange = () => {
    clearInterval(this.snapshotTimer);
    if (!document.hidden) this.refreshSnapshots();
  };

  // Escape leaves the video view, unless a dialog of the card is open (it
  // closes that first). The browser ends its own fullscreen by itself.
  private readonly onKeyDown = (event: KeyboardEvent) => {
    if (
      event.key === "Escape" &&
      this.view.mode === "video" &&
      this.view.surface === "overlay" &&
      !this.openClip &&
      !this.openSnapshot &&
      !this.pausesOpen &&
      !this.castChoice
    ) {
      this.setView(NORMAL);
    }
  };

  // The browser left fullscreen (Escape, its own button, a swipe): the card
  // shows normally again.
  private readonly onFullscreenChange = () => {
    const fullscreen = this.surface !== null && this.shadowRoot?.fullscreenElement === this.surface;
    if (!fullscreen && this.view.mode === "video" && this.view.surface === "native") this.setView(NORMAL);
  };

  private screen = currentScreen();

  private readonly onWindowResize = () => {
    const screen = currentScreen();
    const next = viewModeAfterTurn(this.screen, screen, this.view);
    this.screen = screen;
    if (next !== this.view && this.load.state === "ready") this.setView(next);
  };

  // Everything the card shows, also its dialogs and the doorbell screen, so
  // they stay visible in the video view.
  private get surface(): HTMLElement | null {
    return this.renderRoot.querySelector<HTMLElement>(".surface");
  }

  override firstUpdated(): void {
    this.resizeObserver.observe(this.surface!);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("visibilitychange", this.onVisibilityChange);
    document.addEventListener("keydown", this.onKeyDown);
    document.addEventListener("fullscreenchange", this.onFullscreenChange);
    window.addEventListener("resize", this.onWindowResize);
    window.addEventListener("location-changed", this.openAlertLink);
    this.screen = currentScreen();
    if (this.surface) this.resizeObserver.observe(this.surface);
    this.stopHeaderTracking = trackHeaderHeight(this);
    this.refreshSnapshots();
    if (this.load.state === "ready") this.idle.restart();
    this.shiftTimer = setInterval(() => {
      const step = () => Math.round(Math.random() * 4) - 2;
      this.shift = [step(), step()];
    }, SHIFT_MS);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener("visibilitychange", this.onVisibilityChange);
    document.removeEventListener("keydown", this.onKeyDown);
    document.removeEventListener("fullscreenchange", this.onFullscreenChange);
    window.removeEventListener("resize", this.onWindowResize);
    window.removeEventListener("location-changed", this.openAlertLink);
    // A removed popover closes; without the attribute the card shows
    // again when it comes back.
    this.surface?.removeAttribute("popover");
    this.view = NORMAL;
    clearInterval(this.snapshotTimer);
    clearInterval(this.shiftTimer);
    clearInterval(this.clipTimer);
    this.clipTimer = undefined;
    this.resizeObserver.disconnect();
    this.stopHeaderTracking();
    this.idle.stop();
    this.reviewStore.stop();
    this.activities.clear();
    this.loadStarted = false;
    this.loadGeneration++;
  }

  private refreshSnapshots(): void {
    this.snapshotRefresh = Date.now();
    clearInterval(this.snapshotTimer);
    this.snapshotTimer = setInterval(() => (this.snapshotRefresh = Date.now()), SNAPSHOT_REFRESH_MS);
  }

  override updated(): void {
    if (this.hass) setLogConnection(this.hass);
    if (this.hass && !this.loadStarted) {
      this.loadStarted = true;
      void this.loadConfig();
    }
  }

  private async loadConfig(): Promise<void> {
    const generation = this.loadGeneration;
    try {
      const config = await waitForHubConfig(this.hass, {
        isCurrent: () => this.loadGeneration === generation,
      });
      if (this.loadGeneration !== generation) return;
      if (config.version !== __CARD_VERSION__ && reloadForNewVersion(config.version)) return;
      this.load = { state: "ready", config };
      presignStreams(
        this.hass,
        config.cameras.flatMap((camera) =>
          [camera.stream, camera.fallback_stream]
            .filter((stream): stream is string => Boolean(stream))
            .map((stream) => ({ instanceId: camera.instance_id, stream })),
        ),
      );
      if (this.receiver) return;
      const instanceId = config.cameras[0]?.instance_id;
      if (instanceId) {
        this.reviewStore.start(
          this.hass,
          instanceId,
          config.cameras.map((camera) => camera.frigate_name),
        );
      }
      this.showHome();
      this.idle.setTimeout(config.return_after_seconds);
      this.openAlertLink();
    } catch (error) {
      if (this.loadGeneration !== generation) return;
      const message = errorMessage(error);
      log.error(`The card could not load its setup: ${message}`);
      this.load = { state: "error", message };
    }
  }

  private defaultCamera(config: HubConfig): HubCamera | undefined {
    const wanted = this.cardConfig.main_camera ?? config.default_camera;
    return config.cameras.find((camera) => camera.entity_id === wanted) ?? config.cameras[0];
  }

  // An alert that is still going on has no clip yet: show it live instead.
  // On a phone a clip plays in the main view, which stays on screen above the
  // list; on a larger screen it opens in its own player.
  private async onClipOpen(review: Review): Promise<void> {
    const camera = this.cameraByFrigateName(review.camera);
    if (review.end_time === null || (this.phone && camera)) {
      if (camera) this.selectCamera(camera.entity_id);
      if (review.end_time === null || !camera) return;
      await this.playInMainView(review.start_time - 2);
      return;
    }
    this.openClip = review;
  }

  // Plays the selected camera's recording, once the main view shows it.
  private async playInMainView(time: number): Promise<void> {
    await this.updateComplete;
    await this.mainView()?.updateComplete;
    this.mainView()?.playRecording(time);
  }

  // Shows the alert of a notification's link. The page can load with the
  // link, or Home Assistant can go to it while the card already shows. The
  // clip plays in the main view: the link has no end time, and the alert can
  // still be going on.
  private readonly openAlertLink = (): void => {
    if (this.receiver || this.load.state !== "ready") return;
    const link = parseAlertLink(location.search);
    if (!link) return;
    history.replaceState(history.state, "", location.pathname + withoutAlertLink(location.search) + location.hash);
    this.openClip = undefined;
    this.openSnapshot = link.show === "snapshot" ? link : undefined;
    const camera = this.cameraByFrigateName(link.camera);
    if (!camera) {
      log.warn(`The notification's camera is not in Camera Hub: ${link.camera}`);
      return;
    }
    this.idle.restart();
    this.selectCamera(camera.entity_id);
    if (link.show === "clip") void this.playInMainView(link.time - 2);
  };

  private mainView(): MainView | null {
    return this.renderRoot.querySelector<MainView>("camera-hub-main-view");
  }

  // Starts the downloads of an alert's clip while the finger is still down.
  // The phone plays it in the main view, other screens in the clip player.
  private prepareClip(review: Review): void {
    if (review.end_time === null || this.load.state !== "ready") return;
    if (this.phone) {
      if (this.cameraByFrigateName(review.camera)?.entity_id === this.selected) {
        this.mainView()?.prefetchRecording(review.start_time - 2);
      }
      return;
    }
    const path = clipPlaylistPath(this.load.config.cameras[0]?.instance_id ?? "", review);
    if (!path) return;
    void signedUrls
      .get(this.hass, path)
      .then((url) => prefetchRecording(url))
      .catch(() => undefined);
  }

  private cameraByFrigateName(name: string): HubCamera | undefined {
    if (this.load.state !== "ready") return undefined;
    return this.load.config.cameras.find((camera) => camera.frigate_name === name);
  }

  private selectCamera(entityId: string): void {
    this.selected = entityId;
    this.gridOpen = false;
  }

  // A camera change keeps the clip of the camera before; the toast says
  // where it is.
  override willUpdate(changed: Map<PropertyKey, unknown>): void {
    const previous = changed.get("selected") as string | undefined;
    if (!changed.has("selected") || !previous || previous === this.selected) return;
    const state = this.drafts.get(previous);
    if (state.phase !== "recording" && !hasDraft(state)) return;
    const name = this.cameraById(previous)?.name ?? "the camera";
    const what = state.phase === "recording" ? `The recording of ${name} goes on` : `The clip of ${name} is kept`;
    this.activities.start("Clip").succeed(`${what}. Open ${name} to finish it.`);
  }

  // --- Clips --------------------------------------------------------------------

  private cameraById(entityId: string | undefined): HubCamera | undefined {
    if (this.load.state !== "ready" || !entityId) return undefined;
    return this.load.config.cameras.find((camera) => camera.entity_id === entityId);
  }

  // The clock ticks while a recording runs or waits for Frigate.
  private tickClips(): void {
    this.clipNow = Date.now() / 1000;
    if (!this.clipTimer && this.drafts.ticking) {
      this.clipTimer = setInterval(() => {
        this.clipNow = Date.now() / 1000;
        const opened = this.drafts.tick(this.clipNow);
        if (this.selected && opened.includes(this.selected)) this.showClipStart();
        if (!this.drafts.ticking) {
          clearInterval(this.clipTimer);
          this.clipTimer = undefined;
        }
      }, 1000);
    }
  }

  // The clip opened in the editor: the video shows its start.
  private showClipStart(): void {
    const range = rangeOf(this.drafts.get(this.selected ?? ""), this.clipNow);
    if (range) this.mainView()?.showRecordingAt(range.start);
  }

  // The editor sits on the timeline: open it, and leave the video view.
  private showEditor(): void {
    if (this.view.mode === "video") this.setView(NORMAL);
    if (this.phone) this.tab = "timeline";
    else this.timelineOpen = true;
  }

  private onClipRequest(request: ClipRequest): void {
    const camera = this.selected;
    if (!camera) return;
    const now = Date.now() / 1000;
    if (request.action === "record") {
      this.drafts.update(camera, (state) => record(state, now));
    } else if (request.action === "stop") {
      this.drafts.update(camera, (state) => stop(state, now));
      this.showEditor();
    } else {
      const before = this.drafts.get(camera);
      const after = this.drafts.update(camera, (state) =>
        request.time === undefined ? state : openAt(state, request.time, now),
      );
      if (after.phase === "idle") return;
      this.showEditor();
      if (before !== after) this.showClipStart();
    }
    this.tickClips();
  }

  private onClipEdge(move: ClipEdgeMove & { still: boolean }): void {
    const camera = this.selected;
    if (!camera) return;
    const next = this.drafts.update(camera, (state) => moveEdge(state, move.edge, move.time, latestEnd(Date.now() / 1000)));
    const range = rangeOf(next, this.clipNow);
    if (!range || next.phase !== "editing") return;
    const main = this.mainView();
    // The video area shows the handle's time: its still while the handle
    // moves, then the video there (or the still, where it cannot play).
    if (move.done) main?.showRecordingAt(range[move.edge]);
    else if (move.still) main?.previewRecording(range[move.edge]);
  }

  private onClipEdit(edit: ClipEdit): void {
    const camera = this.cameraById(this.selected);
    if (!camera) return;
    const id = camera.entity_id;
    if (edit.action === "cancel") {
      this.drafts.set(id, IDLE);
    } else if (edit.action === "nudge") {
      const next = this.drafts.update(id, (state) =>
        nudge(state, edit.edge, edit.seconds, latestEnd(Date.now() / 1000)),
      );
      const range = rangeOf(next, this.clipNow);
      if (range) this.mainView()?.showRecordingAt(range[edit.edge]);
    } else if (edit.action === "preview") {
      const range = rangeOf(this.drafts.get(id), this.clipNow);
      if (range) this.mainView()?.previewClip(range.start, range.end);
    } else {
      void this.saveDraft(camera);
    }
  }

  private async saveDraft(camera: HubCamera): Promise<void> {
    const id = camera.entity_id;
    const state = this.drafts.update(id, save);
    if (state.phase !== "saving") return;
    const range = state.range;
    const source = { instanceId: camera.instance_id, camera: camera.frigate_name, cameraName: camera.name };
    let failure: unknown;
    const result = await track<SavedClip>(
      this,
      { label: savingLabel(source, range), failure: "The clip was not saved", success: (done) => savedClipMessage(range, done) },
      (report) =>
        saveClip(this.hass, source, range, report).catch((error: unknown) => {
          failure = error;
          throw error;
        }),
    );
    if (!result) {
      this.drafts.update(id, (current) => saveFailed(current, errorMessage(failure)));
      return;
    }
    const message = savedClipMessage(range, result);
    // The user closed the share sheet: the clip stays in the editor.
    this.drafts.update(id, (current) =>
      message ? saved(current, result.range, message) : current.phase === "saving" ? openRange(range) : current,
    );
  }

  private pinnedCameras(): HubCamera[] {
    return this.load.state === "ready" ? pinnedCameras(this.pinned, this.load.config.cameras) : [];
  }

  // The view the card starts with and returns to when idle: the pinned
  // cameras, or the default camera.
  private showHome(): void {
    if (this.load.state !== "ready") return;
    this.showView(homeView(this.pinView(), this.load.config.cameras, this.defaultCamera(this.load.config)?.entity_id));
  }

  private togglePin(entityId: string): void {
    if (this.load.state !== "ready") return;
    const view = togglePinView(
      this.pinView(),
      entityId,
      this.load.config.cameras,
      this.defaultCamera(this.load.config)?.entity_id,
    );
    writeList(PINNED_KEY, view.pinned);
    this.showView(view);
    // The view stays, so say where the pinned cameras show together.
    const count = pinnedCameras(view.pinned, this.load.config.cameras).length;
    if (view.pinned.includes(entityId) && count > 1 && !view.gridOpen) {
      this.activities.start("Pinning").succeed(`${count} cameras pinned. "Pinned" shows them together.`);
    }
  }

  private pinView(): PinView {
    return { pinned: this.pinned, selected: this.selected, gridOpen: this.gridOpen };
  }

  private showView(view: PinView): void {
    this.pinned = view.pinned;
    this.selected = view.selected;
    this.gridOpen = view.gridOpen;
    // The grid replaces the timeline, which is of one camera.
    if (view.gridOpen) {
      this.timelineOpen = false;
      if (this.tab === "timeline") this.tab = "cameras";
    }
  }

  override render() {
    const classes = [
      "surface",
      this.view.mode === "video" ? `video ${this.view.surface}` : "",
      this.receiver ? "receiver" : "",
    ];
    return html`<div class=${classes.join(" ")}>
      ${this.renderContent()}
      ${this.receiver
        ? nothing
        : html`<camera-hub-activity-layer .activities=${this.activities.visible}></camera-hub-activity-layer>`}
    </div>`;
  }

  private renderContent() {
    if (this.load.state === "loading") return html`<div class="notice">Loading cameras…</div>`;
    if (this.load.state === "error") {
      return html`<div class="notice">Camera Hub is not available: ${this.load.message}</div>`;
    }
    const { cameras, doorbell } = this.load.config;
    const ringing =
      doorbell?.camera && doorbell.active_entity
        ? this.hass.states[doorbell.active_entity]?.state === "on"
        : false;
    // The TV has no input and plays one video at a time: its cast screen
    // shows the doorbell camera itself, without the takeover's controls.
    if (this.receiver) {
      return html`<camera-hub-cast-screen
        .hass=${this.hass}
        .cameras=${cameras}
        .snapshotRefresh=${this.snapshotRefresh}
        .doorbell=${ringing ? (doorbell?.camera ?? undefined) : undefined}
      ></camera-hub-cast-screen>`;
    }
    const main = cameras.find((camera) => camera.entity_id === this.selected);
    const pinned = this.pinnedCameras();
    // The timeline is of one camera, so it shows that camera instead.
    const video = this.view.mode === "video";
    const timelineShown = !video && (this.phone ? this.tab === "timeline" : this.timelineOpen);
    const gridShown = this.gridOpen && pinned.length > 1 && !timelineShown;
    const alerting = new Set(
      this.reviewStore.reviews
        .filter((review) => review.end_time === null)
        .map((review) => review.camera),
    );
    const actions = this.viewActions(alerting.size > 0);
    const clip: ClipState = main ? this.drafts.get(main.entity_id) : IDLE;
    const clipRange = rangeOf(clip, this.clipNow);
    const mainView = gridShown
      ? html`<camera-hub-camera-grid
          .hass=${this.hass}
          .cameras=${pinned}
          .snapshotRefresh=${this.snapshotRefresh}
          .suspended=${ringing}
          .phone=${this.phone && !video}
          .wholeScreen=${video}
          >${actions}</camera-hub-camera-grid
        >`
      : html`<camera-hub-main-view
          .hass=${this.hass}
          .camera=${main}
          .snapshotRefresh=${this.snapshotRefresh}
          .timelineOpen=${timelineShown}
          .timelineButton=${!this.phone && !video}
          .pinned=${main !== undefined && this.pinned.includes(main.entity_id)}
          .suspended=${ringing}
          .clip=${clip}
          .clipNow=${this.clipNow}
          >${actions}</camera-hub-main-view
        >`;
    const tiles = html`<camera-hub-tile-rail
      .hass=${this.hass}
      .cameras=${cameras}
      .selected=${this.selected}
      .refresh=${this.snapshotRefresh}
      .alerting=${alerting}
      .pinned=${this.pinned}
      .gridShown=${gridShown}
    ></camera-hub-tile-rail>`;
    const timelineClip: TimelineClip | undefined = clipRange
      ? { range: clipRange, editable: clip.phase === "editing" || clip.phase === "failed" }
      : undefined;
    const editor =
      main && clip.phase !== "idle" && clip.phase !== "recording"
        ? html`<camera-hub-clip-editor
            .hass=${this.hass}
            .camera=${main}
            .clip=${clip}
            .now=${this.clipNow}
            .playable=${!this.undecodable.has(main.entity_id)}
          ></camera-hub-clip-editor>`
        : nothing;
    const timeline = main
      ? html`${editor}<camera-hub-vertical-timeline
          .hass=${this.hass}
          .camera=${main}
          .position=${this.playbackPosition}
          .clip=${timelineClip}
        ></camera-hub-vertical-timeline>`
      : nothing;
    const pause = html`<camera-hub-pause-bar
      .hass=${this.hass}
      .zones=${this.load.config.zones ?? []}
    ></camera-hub-pause-bar>`;
    const alerts = html`<camera-hub-clips-strip
      .hass=${this.hass}
      .cameras=${cameras}
      .store=${this.reviewStore}
      .layout=${this.phone ? "list" : "row"}
    >
      ${this.phone ? nothing : this.pausesButton()}
    </camera-hub-clips-strip>`;
    return html`
      ${this.renderLayout(mainView, tiles, alerts, timeline, pause, main, alerting.size > 0)}
      ${this.openClip
        ? html`<camera-hub-clip-modal
            .hass=${this.hass}
            .review=${this.openClip}
            .instanceId=${cameras[0]?.instance_id ?? ""}
            .cameraName=${this.cameraByFrigateName(this.openClip.camera)?.name ?? this.openClip.camera}
          ></camera-hub-clip-modal>`
        : nothing}
      ${this.openSnapshot
        ? html`<camera-hub-snapshot-modal
            .src=${snapshotPath(this.openSnapshot.eventId)}
            .cameraName=${this.cameraByFrigateName(this.openSnapshot.camera)?.name ?? this.openSnapshot.camera}
          ></camera-hub-snapshot-modal>`
        : nothing}
      ${this.castChoice
        ? html`<camera-hub-cast-dialog
            .hass=${this.hass}
            .cameras=${cameras}
            .targets=${this.load.config.cast_targets}
            .casting=${this.castingPlayers()}
            .chosen=${this.castChoice}
            .loading=${this.castLoading}
          ></camera-hub-cast-dialog>`
        : nothing}
      ${ringing && doorbell?.camera && doorbell.active_entity
        ? html`<camera-hub-doorbell-overlay
            .hass=${this.hass}
            .camera=${doorbell.camera}
            .activeEntity=${doorbell.active_entity}
            .snapshotRefresh=${this.snapshotRefresh}
          ></camera-hub-doorbell-overlay>`
        : nothing}
    `;
  }

  // The zones that send phone notifications, and which of them are paused.
  private notifyZones(): { zones: HubZone[]; paused: HubZone[] } {
    const all = this.load.state === "ready" ? (this.load.config.zones ?? []) : [];
    const zones = all.filter((zone) => zone.notify);
    const paused = zones.filter(
      (zone) => zone.switch_entity && this.hass.states[zone.switch_entity]?.state === "off",
    );
    return { zones, paused };
  }

  private pausesButton() {
    const { zones, paused } = this.notifyZones();
    if (zones.length === 0) return nothing;
    const label =
      paused.length === 0
        ? "Phone alerts"
        : paused.length === 1
          ? `${paused[0].name} paused`
          : `${paused.length} zones paused`;
    return html`<button
      slot="actions"
      class="pill-button ${paused.length ? "paused" : ""}"
      @click=${() => (this.pausesOpen = true)}
    >
      <ha-icon icon=${paused.length ? "mdi:bell-sleep" : "mdi:bell-outline"}></ha-icon>${label}
    </button>`;
  }

  private setRailCollapsed(collapsed: boolean): void {
    this.railCollapsed = collapsed;
    writeFlag(RAIL_COLLAPSED_KEY, collapsed);
  }

  private setAlertsCollapsed(collapsed: boolean): void {
    this.alertsCollapsed = collapsed;
    writeFlag(ALERTS_COLLAPSED_KEY, collapsed);
  }

  // Shows the card as `next` says. The overlay is the browser's top layer (a
  // manual popover), which is above Home Assistant's header and sidebar
  // whatever its containers do: a fixed position alone would stay inside an
  // ancestor with a transform or containment. The popover attribute is only
  // set while the overlay shows, because a closed popover is not shown at
  // all. Browsers without popovers (Chrome before 114) get the fixed
  // position only. The request for fullscreen must run in the tap's task;
  // when the browser refuses it, the overlay shows instead.
  private setView(next: ViewMode): void {
    const surface = this.surface;
    if (!surface) return;
    const overlay = next.mode === "video" && next.surface === "overlay";
    if (overlay && !surface.hasAttribute("popover") && typeof surface.showPopover === "function") {
      surface.popover = "manual";
      surface.showPopover();
    } else if (!overlay && surface.hasAttribute("popover")) {
      surface.hidePopover();
      surface.removeAttribute("popover");
    }
    const native = next.mode === "video" && next.surface === "native";
    const fullscreen = this.shadowRoot?.fullscreenElement === surface;
    if (native && !fullscreen) {
      surface.requestFullscreen().catch((error: unknown) => {
        log.warn(`The browser refused fullscreen; the card covers the page instead: ${errorMessage(error)}`);
        if (this.view === next) this.setView({ ...next, surface: "overlay" });
      });
    } else if (!native && fullscreen) {
      document.exitFullscreen().catch(() => undefined);
    }
    this.view = next;
  }

  private castingPlayers(): string[] {
    return this.load.state === "ready" ? castingPlayers(this.hass.states, this.load.config.cast_targets) : [];
  }

  // A TV that casts keeps its cameras, so only the live one can change.
  // Otherwise the cameras on screen are ticked first: the pinned ones, or
  // the one in the main view. The first is live.
  private async openCast(): Promise<void> {
    const pinned = this.pinnedCameras().map((camera) => camera.entity_id);
    this.castChoice = { cameras: pinned.length > 0 ? pinned : this.selected ? [this.selected] : [], live: null };
    const casting = this.castingPlayers();
    if (casting.length === 0) return;
    this.castLoading = true;
    const list = await track(
      this,
      { label: "Reading the cameras on the TV", failure: "The cameras on the TV did not load" },
      getCastList(this.hass),
    );
    this.castLoading = false;
    if (this.castChoice && list?.player && casting.includes(list.player) && list.cameras.length > 0) {
      this.castChoice = { cameras: list.cameras, live: list.live };
    }
  }

  private onViewAction(action: ViewAction): void {
    if (action === "cast") void this.openCast();
    else if (action === "cameras") this.setRailCollapsed(!this.railCollapsed);
    else if (action === "alerts") this.setAlertsCollapsed(!this.alertsCollapsed);
    else this.setView(this.view.mode === "video" ? NORMAL : videoMode("button", document.fullscreenEnabled));
  }

  private viewActions(alerting: boolean) {
    const buttons = viewButtons({
      phone: this.phone,
      video: this.view.mode === "video",
      timelineOpen: this.timelineOpen,
      camerasHidden: this.railCollapsed,
      alertsHidden: this.alertsCollapsed,
      alerting,
      castEnabled: this.load.state === "ready" && this.load.config.cast_targets.length > 0,
      casting: this.castingPlayers().length > 0,
    });
    return html`<div slot="actions" class="view-actions">
      ${buttons.map(
        (button) => html`<button
          class="view-action ${button.pressed ? "on" : ""}"
          aria-label=${button.label}
          aria-pressed=${button.pressed === undefined ? nothing : String(button.pressed)}
          title=${button.label}
          @click=${(event: Event) => {
            event.stopPropagation();
            this.onViewAction(button.action);
          }}
        >
          <ha-icon icon=${button.icon}></ha-icon>${button.dot ? html`<span class="tab-dot red"></span>` : nothing}
        </button>`,
      )}
    </div>`;
  }

  // One layout for the tablet and the phone. The main view keeps its place
  // in it, so it stays the same element when the card changes between them
  // (a phone that turns to landscape is as wide as a tablet) and when the
  // video view hides the other parts: its live stream and its recording
  // play on, without a new connection.
  private renderLayout(
    mainView: TemplateResult,
    tiles: TemplateResult,
    alerts: TemplateResult,
    timeline: TemplateResult | typeof nothing,
    pause: TemplateResult,
    main: HubCamera | undefined,
    alerting: boolean,
  ) {
    const video = this.view.mode === "video";
    const phone = this.phone;
    const collapsed = video || (this.railCollapsed && !this.timelineOpen);
    const alertsCollapsed = video || this.alertsCollapsed;
    const classes = phone
      ? "layout phone"
      : `layout tablet ${collapsed ? "collapsed" : ""} ${alertsCollapsed ? "alerts-collapsed" : ""}`;
    return html`
      <div class=${classes} style=${phone ? "" : `translate: ${this.shift[0]}px ${this.shift[1]}px`}>
        <div class="main-area">${mainView}${phone && !video ? this.phoneTabs(alerting) : nothing}</div>
        ${video
          ? nothing
          : phone
            ? this.phonePanel(tiles, alerts, timeline, pause)
            : this.tabletParts(tiles, alerts, timeline, main, collapsed)}
      </div>
      ${this.pausesOpen && !phone
        ? html`<div class="sheet-backdrop" @click=${() => (this.pausesOpen = false)}>
            <div class="sheet" role="dialog" aria-label="Phone alerts" @click=${(event: Event) => event.stopPropagation()}>
              <div class="sheet-head">
                <span>Phone alerts</span>
                <button class="icon-button" aria-label="Close" @click=${() => (this.pausesOpen = false)}>
                  <ha-icon icon="mdi:close"></ha-icon>
                </button>
              </div>
              ${pause}
            </div>
          </div>`
        : nothing}
    `;
  }

  // Tablet: the tiles or the timeline next to the main view, the alerts
  // under it.
  private tabletParts(
    tiles: TemplateResult,
    alerts: TemplateResult,
    timeline: TemplateResult | typeof nothing,
    main: HubCamera | undefined,
    collapsed: boolean,
  ) {
    let side: TemplateResult | typeof nothing = nothing;
    if (this.timelineOpen) {
      side = html`<div class="side ${hasDraft(this.drafts.get(main?.entity_id ?? "")) ? "editing" : ""}">
        <div class="side-head">
          <span>Timeline · ${main?.name ?? ""}</span>
          <button class="pill-button" @click=${() => (this.timelineOpen = false)}>
            <ha-icon icon="mdi:close"></ha-icon>Close
          </button>
        </div>
        ${timeline}
      </div>`;
    } else if (!collapsed) {
      side = html`<div class="side">${tiles}</div>`;
    }
    return html`${side} ${this.alertsCollapsed ? nothing : alerts}`;
  }

  private notifyTab(): boolean {
    return this.notifyZones().zones.length > 0;
  }

  private phoneTabs(alerting: boolean) {
    const paused = this.notifyZones().paused.length > 0;
    const tabs: Array<{ id: PhoneTab; label: string; dot?: string }> = [
      { id: "cameras", label: "Cameras" },
      { id: "alerts", label: "Alerts", dot: alerting ? "red" : undefined },
      { id: "timeline", label: "Timeline" },
      ...(this.notifyTab() ? [{ id: "pause" as const, label: "Pause", dot: paused ? "amber" : undefined }] : []),
    ];
    return html`<div class="tabs" role="tablist">
      ${tabs.map(
        (tab) => html`<button
          role="tab"
          aria-selected=${this.tab === tab.id}
          class="tab ${this.tab === tab.id ? "on" : ""}"
          @click=${() => (this.tab = tab.id)}
        >
          ${tab.label}${tab.dot ? html`<span class="tab-dot ${tab.dot}"></span>` : nothing}
        </button>`,
      )}
    </div>`;
  }

  // Phone: the open tab, under the video and the tabs.
  private phonePanel(
    tiles: TemplateResult,
    alerts: TemplateResult,
    timeline: TemplateResult | typeof nothing,
    pause: TemplateResult,
  ) {
    return html`<div class="panel">
      ${this.tab === "alerts"
        ? alerts
        : this.tab === "timeline"
          ? timeline
          : this.tab === "pause" && this.notifyTab()
            ? pause
            : tiles}
    </div>`;
  }

  static override styles = [
    tokens,
    css`
      :host {
        /* The height of Home Assistant's header; set from the real header
           by trackHeaderHeight when the card is in a dashboard. */
        --ch-header: calc(var(--header-height, 56px) + var(--safe-area-inset-top, 0px));
        display: block;
      }
      .surface {
        container-type: inline-size;
        background: var(--ch-bg);
        border-radius: var(--ch-radius-main);
        padding: var(--ch-gap);
        color: var(--ch-text);
      }
      /* The video view: only the main view, as large as the screen allows,
         in the middle of a black screen. No header covers it. */
      .surface.video {
        --ch-header: env(safe-area-inset-top, 0px);
        box-sizing: border-box;
        display: grid;
        align-content: center;
        overflow: hidden;
        padding: 0;
        border-radius: 0;
        background: #000;
      }
      .surface.video .layout {
        --ch-main-max-height: 100dvh;
      }
      /* The empty rows of the hidden parts take no room: with their gaps
         the video would be taller than the screen and lose its top. */
      .surface.video .layout.tablet,
      .surface.video .layout.phone {
        gap: 0;
      }
      /* The video reaches the screen's edges, so the controls over it keep
         clear of the edges, a notch and the system bars. */
      .surface.video {
        --ch-inset-top: max(16px, env(safe-area-inset-top, 0px));
        --ch-inset-right: max(16px, env(safe-area-inset-right, 0px));
        --ch-inset-bottom: max(8px, env(safe-area-inset-bottom, 0px));
        --ch-inset-left: max(16px, env(safe-area-inset-left, 0px));
      }
      .surface.video camera-hub-main-view,
      .surface.video camera-hub-camera-grid {
        --ch-radius-main: 0px;
      }
      .surface.video .main-area {
        position: static;
        margin: 0;
        padding: 0;
        background: none;
      }
      /* On a TV (Home Assistant Cast) the cameras fill the screen. Nothing
         around the video clips, contains or moves it (see tv-live.ts). */
      .surface.receiver {
        container-type: normal;
        padding: 0;
        border-radius: 0;
        background: #000;
      }
      .surface.overlay {
        position: fixed;
        /* Over Home Assistant's header and sidebar where the top layer is
           missing. */
        z-index: 100;
        inset: 0;
        width: 100%;
        height: 100%;
        max-width: none;
        max-height: none;
        margin: 0;
        border: 0;
      }
      .view-actions {
        display: flex;
        gap: 6px;
      }
      .view-action {
        position: relative;
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: rgba(0, 0, 0, 0.45);
        color: var(--ch-text);
        cursor: pointer;
        touch-action: manipulation;
        -webkit-backdrop-filter: blur(8px);
        backdrop-filter: blur(8px);
        --mdc-icon-size: 20px;
      }
      /* A toggle that is on: the part of the layout shows. */
      .view-action.on {
        background: rgba(76, 141, 255, 0.55);
      }
      .view-action .tab-dot {
        position: absolute;
        top: 4px;
        right: 4px;
      }
      .layout.tablet {
        transition: translate 2s ease;
        display: grid;
        gap: calc(var(--ch-gap) * 1.5) var(--ch-gap);
        grid-template-columns: minmax(0, 1fr);
        grid-template-areas: "main" "clips" "rail";
        --ch-rail-columns: 3;
      }
      camera-hub-main-view,
      camera-hub-camera-grid {
        grid-area: main;
      }
      camera-hub-clips-strip {
        grid-area: clips;
        min-width: 0;
      }
      .side {
        grid-area: rail;
      }
      .side {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
        --ch-timeline-height: calc(100dvh - var(--ch-header) - 140px);
      }
      /* The clip editor above the timeline takes about 190 px. */
      .side.editing {
        --ch-timeline-height: calc(100dvh - var(--ch-header) - 330px);
      }
      .side-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 13px;
        font-weight: 600;
        color: var(--ch-text-secondary);
      }
      .pill-button {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: 40px;
        padding: 0 14px;
        border: 1px solid var(--ch-hairline);
        border-radius: 999px;
        background: var(--ch-surface);
        color: var(--ch-text);
        font: inherit;
        font-size: 13px;
        font-weight: 600;
        white-space: nowrap;
        cursor: pointer;
        touch-action: manipulation;
        --mdc-icon-size: 18px;
      }
      .pill-button.paused {
        border-color: rgba(255, 176, 32, 0.5);
        color: var(--ch-amber);
      }
      .sheet-backdrop {
        position: fixed;
        inset: 0;
        z-index: 10;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(0, 0, 0, 0.55);
      }
      .sheet {
        width: min(480px, 100%);
        max-height: 90vh;
        overflow: auto;
        padding: 16px;
        border-radius: var(--ch-radius-main);
        background: var(--ch-bg);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
      }
      .sheet-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 18px;
        font-weight: 600;
      }
      .icon-button {
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        border: 0;
        border-radius: 50%;
        background: var(--ch-surface);
        color: var(--ch-text);
        cursor: pointer;
      }
      /* Tablet and desktop: the tiles sit in a column next to the main view,
         and the alerts run under the main view. The video is limited in
         height so the alerts stay on screen. Hidden tiles or alerts give the
         video their room. */
      @container (min-width: 900px) {
        .layout.tablet {
          grid-template-columns: minmax(0, 1fr) clamp(280px, 30%, 420px);
          grid-template-areas: "main rail" "clips rail";
          grid-template-rows: auto 1fr;
          align-items: start;
          --ch-rail-columns: 2;
          --ch-main-max-height: calc(100dvh - var(--ch-header) - 200px);
        }
        .layout.tablet.collapsed {
          grid-template-columns: minmax(0, 1fr);
          grid-template-areas: "main" "clips";
        }
        .layout.tablet.alerts-collapsed {
          --ch-main-max-height: calc(100dvh - var(--ch-header) - 2 * var(--ch-gap));
        }
      }
      /* Phone: the video and the tabs stay under Home Assistant's header
         while the open tab scrolls. */
      /* On the tablet the main view is an item of the layout's grid. */
      .layout.tablet .main-area {
        display: contents;
      }
      .layout.phone {
        --ch-rail-columns: 2;
        /* The timeline fills the screen under the video and the tabs. */
        --ch-timeline-height: max(320px, calc(100dvh - var(--ch-header) - 400px));
      }
      .layout.phone .main-area {
        position: sticky;
        top: var(--ch-header);
        z-index: 2;
        margin: calc(var(--ch-gap) * -1) calc(var(--ch-gap) * -1) 0;
        padding: var(--ch-gap) var(--ch-gap) 0;
        background: var(--ch-bg);
      }
      .tabs {
        display: flex;
        gap: 4px;
        margin: 12px 0;
        padding: 4px;
        border-radius: 999px;
        background: var(--ch-surface);
      }
      .tab {
        flex: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 44px;
        border: 0;
        border-radius: 999px;
        background: none;
        color: var(--ch-text-secondary);
        font: inherit;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        touch-action: manipulation;
      }
      .tab.on {
        background: var(--ch-surface-raised);
        color: var(--ch-text);
      }
      .tab-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
      }
      .tab-dot.red {
        background: var(--ch-red);
      }
      .tab-dot.amber {
        background: var(--ch-amber);
      }
      .notice {
        padding: 24px;
        color: var(--ch-text-secondary);
      }
    `,
  ];
}

defineElement("camera-hub-card", CameraHubCard);

const registry = window as unknown as { customCards?: Array<Record<string, unknown>> };
registry.customCards ??= [];
registry.customCards.push({
  type: "camera-hub-card",
  name: "Camera Hub",
  description: "Live cameras, clips and alerts from Frigate.",
});

// The TV is not the wall tablet, and it has no Home Assistant app to change
// the page in.
if (!isCastReceiver()) startDoorbellNavigator();

console.info(`Camera Hub card ${__CARD_VERSION__}`);
