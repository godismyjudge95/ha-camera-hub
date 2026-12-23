// Saving a still of a video frame, or a part of a camera's recording, to
// the device.

import { getRecordingSegments } from "./api/frigate";
import { signedUrls } from "./api/signed-urls";
import type { Progress } from "./activity";
import { type ClipRange, duration, lengthLabel, recordedPart } from "./clip";
import type { HomeAssistant } from "./ha-types";

// Frigate cuts an MP4 from its recordings for this time range; the Frigate
// integration proxies it.
export function recordingClipPath(instanceId: string, camera: string, start: number, end: number): string {
  return (
    `/api/frigate/${encodeURIComponent(instanceId)}/recording/${encodeURIComponent(camera)}` +
    `/start/${Math.floor(start)}/end/${Math.ceil(end)}`
  );
}

// "Front Door 2026-12-03 21-14-05", safe as a file name everywhere.
export function fileName(cameraName: string, epochSeconds: number, extension: string): string {
  const date = new Date(epochSeconds * 1000);
  const pad = (value: number) => String(value).padStart(2, "0");
  const stamp =
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ` +
    `${pad(date.getHours())}-${pad(date.getMinutes())}-${pad(date.getSeconds())}`;
  const name = cameraName.replace(/[\\/:*?"<>|]+/g, "").trim() || "Camera";
  return `${name} ${stamp}.${extension}`;
}

function download(href: string, name: string): void {
  const link = document.createElement("a");
  link.href = href;
  link.download = name;
  link.rel = "noopener";
  link.style.display = "none";
  document.body.append(link);
  link.click();
  link.remove();
}

// How a file was saved. "started": the browser (or the Home Assistant app's
// download manager) downloads it and shows its progress. "cancelled": the
// user closed the share sheet.
export type SaveResult = "shared" | "downloaded" | "started" | "cancelled";

// A phone gets the share sheet (save to photos, send in a message); other
// devices, and a phone whose share sheet refuses (for example after a long
// download, when the tap no longer counts), download the file.
async function saveBlob(blob: Blob, name: string): Promise<SaveResult> {
  const file = new File([blob], name, { type: blob.type });
  const coarse = matchMedia("(pointer: coarse)").matches;
  if (coarse && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return "shared";
    } catch (error) {
      if ((error as { name?: string }).name === "AbortError") return "cancelled";
    }
  }
  const url = URL.createObjectURL(blob);
  download(url, name);
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
  return "downloaded";
}

// The picture the video shows now, at the video's full resolution, as a
// JPEG.
export async function saveFrame(video: HTMLVideoElement, name: string): Promise<SaveResult> {
  if (!video.videoWidth || !video.videoHeight) throw new Error("No picture has arrived yet");
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d")!.drawImage(video, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.92));
  if (!blob) throw new Error("This browser could not make the picture");
  return saveBlob(blob, name);
}

function megabytes(bytes: number): string {
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}

// Downloads a media file and checks that it is one: an error page from
// Home Assistant or Frigate must not be saved as a video.
export async function fetchMedia(
  url: string,
  type: "video/mp4" | "image/jpeg",
  onProgress: (progress: Progress) => void = () => {},
): Promise<Blob> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`The server answered with error ${response.status}`);
  const received = (response.headers.get("Content-Type") ?? "").split(";")[0].trim().toLowerCase();
  if (received !== type) throw new Error(`The server sent ${received || "no file type"}, not ${type}`);
  const total = Number(response.headers.get("Content-Length")) || undefined;
  if (!response.body) return response.blob();
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    bytes += value.byteLength;
    onProgress({
      fraction: total ? bytes / total : undefined,
      detail: total ? `${megabytes(bytes)} of ${megabytes(total)}` : megabytes(bytes),
    });
  }
  if (bytes === 0) throw new Error("The server sent an empty file");
  return new Blob(chunks as BlobPart[], { type });
}

// --- Clips ------------------------------------------------------------------

// How a clip gets to the device.
// - "link": the browser downloads the signed link itself. In the Home
//   Assistant app the system's download manager does it, with its progress
//   in the notifications, and the clip never sits in the page's memory (the
//   app would read a blob: link into memory a second time).
// - "share": the card downloads the clip into memory, with its progress, and
//   opens the share sheet (save to photos, send in a message). Only for a
//   phone's browser, and a clip small enough for its memory.
export type ClipSavePath = "link" | "share";

export interface SaveDevice {
  userAgent: string;
  // A touch screen: a phone or a tablet.
  coarsePointer: boolean;
  // The browser shares video files.
  canShareFiles: boolean;
}

// A camera's main stream is up to about 4 Mbit/s.
const BYTES_PER_SECOND = 500_000;
// The largest clip the "share" path holds in memory: about 3 minutes.
export const SHARE_MAX_BYTES = 100_000_000;

export function estimatedBytes(seconds: number): number {
  return seconds * BYTES_PER_SECOND;
}

// The Home Assistant app adds "Home Assistant/<version> (...)" to the
// WebView's user agent (Android: HomeAssistantApis.USER_AGENT_STRING; iOS:
// HomeAssistantAPI.userAgent).
export function isHomeAssistantApp(userAgent: string): boolean {
  return userAgent.includes("Home Assistant/");
}

export function clipSavePath(device: SaveDevice, seconds: number): ClipSavePath {
  if (isHomeAssistantApp(device.userAgent)) return "link";
  if (!device.coarsePointer || !device.canShareFiles) return "link";
  return estimatedBytes(seconds) <= SHARE_MAX_BYTES ? "share" : "link";
}

export function currentDevice(): SaveDevice {
  const probe = new File([new Uint8Array(1)], "clip.mp4", { type: "video/mp4" });
  return {
    userAgent: navigator.userAgent,
    coarsePointer: matchMedia("(pointer: coarse)").matches,
    canShareFiles: Boolean(navigator.canShare?.({ files: [probe] })),
  };
}

export interface ClipSource {
  instanceId: string;
  // Frigate's name of the camera.
  camera: string;
  // The name the user knows.
  cameraName: string;
}

export interface SavedClip {
  result: SaveResult;
  // The part that was saved: the recorded part of the range asked for.
  range: ClipRange;
}

function clock(time: number): string {
  return new Date(time * 1000).toLocaleTimeString([], { hour: "numeric", minute: "2-digit", second: "2-digit" });
}

// "Saving 1:30 clip of Nursery".
export function savingLabel(source: ClipSource, range: ClipRange): string {
  return `Saving ${lengthLabel(duration(range))} clip of ${source.cameraName}`;
}

// Saves the recording of `range` as an MP4. Frigate's list of recording
// segments (a small request) says first whether the range has any
// recording; the clip then starts and ends where the recording does. The
// link is signed, so its request needs no login header.
export async function saveClip(
  hass: HomeAssistant,
  source: ClipSource,
  range: ClipRange,
  onProgress?: (progress: Progress) => void,
  device: SaveDevice = currentDevice(),
): Promise<SavedClip> {
  const segments = await getRecordingSegments(hass, source.instanceId, source.camera, range.start, range.end);
  const part = recordedPart(range, segments);
  if (!part) {
    throw new Error(
      `Frigate has no recording of ${source.cameraName} from ${clock(range.start)} to ${clock(range.end)}`,
    );
  }
  const url = await signedUrls.get(hass, recordingClipPath(source.instanceId, source.camera, part.start, part.end));
  const name = fileName(source.cameraName, part.start, "mp4");
  if (clipSavePath(device, duration(part)) === "link") {
    download(url, name);
    return { result: "started", range: part };
  }
  return { result: await saveBlob(await fetchMedia(url, "video/mp4", onProgress), name), range: part };
}

// The toast after a clip is saved; none when the user closed the share
// sheet. It says when the recording covers only a part of the range.
export function savedClipMessage(asked: ClipRange, saved: SavedClip): string | undefined {
  if (saved.result === "cancelled") return undefined;
  const done = saved.result === "started" ? "Download started" : "The clip is saved";
  const cut = duration(asked) - duration(saved.range) > 2;
  return cut ? `${done}: ${lengthLabel(duration(saved.range))}, the recorded part` : done;
}

// The toast after a picture is saved; none when the user closed the share
// sheet.
export function savedPictureMessage(result: SaveResult): string | undefined {
  return result === "cancelled" ? undefined : "The picture is saved";
}
