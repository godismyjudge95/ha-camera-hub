// Saving a still of a video frame, or a part of a camera's recording, to
// the device.

import { signedUrls } from "./api/signed-urls";
import type { Progress } from "./activity";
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

// How a file was saved. "cancelled": the user closed the share sheet.
export type SaveResult = "shared" | "downloaded" | "cancelled";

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

// Saves the recording between two times as an MP4. The link is signed, so
// the request needs no login header.
export async function saveRecording(
  hass: HomeAssistant,
  instanceId: string,
  camera: string,
  start: number,
  end: number,
  name: string,
  onProgress?: (progress: Progress) => void,
): Promise<SaveResult> {
  const url = await signedUrls.get(hass, recordingClipPath(instanceId, camera, start, end));
  return saveBlob(await fetchMedia(url, "video/mp4", onProgress), name);
}

// The toast after a save; none when the user closed the share sheet.
export function savedMessage(what: "picture" | "clip"): (result: SaveResult) => string | undefined {
  return (result) => (result === "cancelled" ? undefined : `The ${what} is saved`);
}
