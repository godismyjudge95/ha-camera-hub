// Saving a still of a video frame, or a part of a camera's recording, to
// the device.

import { signedUrls } from "./api/signed-urls";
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

// The picture the video shows now, at the video's full resolution, as a
// JPEG. A phone gets the share sheet (save to photos, send in a message);
// other devices download the file.
export async function saveFrame(video: HTMLVideoElement, name: string): Promise<void> {
  if (!video.videoWidth || !video.videoHeight) throw new Error("No picture has arrived yet");
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d")!.drawImage(video, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.92));
  if (!blob) throw new Error("This browser could not make the picture");
  const file = new File([blob], name, { type: "image/jpeg" });
  const coarse = matchMedia("(pointer: coarse)").matches;
  if (coarse && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return;
    } catch (error) {
      // The user closed the share sheet: nothing more to do.
      if ((error as { name?: string }).name === "AbortError") return;
    }
  }
  const url = URL.createObjectURL(blob);
  download(url, name);
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

// Downloads the recording between two times as an MP4. The link is signed,
// so the download also works where the browser hands it to the system (the
// Android app's download manager) without the login.
export async function saveRecording(
  hass: HomeAssistant,
  instanceId: string,
  camera: string,
  start: number,
  end: number,
  name: string,
): Promise<void> {
  const url = await signedUrls.get(hass, recordingClipPath(instanceId, camera, start, end));
  download(url, name);
}
