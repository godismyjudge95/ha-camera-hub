// The time of a camera's recording that the main view shows, and how far
// it is. The main view owns it; the video overlay and the timeline's play
// line show it.
//
// - "still": a picture of the recording at `time` only, while the user
//   drags the timeline's play line.
// - "loading": the user chose `time`. Its picture shows while the video
//   loads, and `time` stays until the video shows a frame.
// - "playing": the video shows, and `time` follows it.
// - "waiting": the video waits for data (a stall, or a seek in it).
// - "undecodable": this device cannot decode the recording. The picture of
//   `time` shows with the message; another time shows another picture.
// - "failed": the recording did not load; the message says why.
export type SeekPhase = "still" | "loading" | "playing" | "waiting" | "undecodable" | "failed";

export interface Seek {
  // Epoch seconds.
  time: number;
  phase: SeekPhase;
  message?: string;
}

// A frame of the video counts as the chosen time when it is this close:
// the video can only start at a frame.
const FRAME_TOLERANCE_SECONDS = 2;

export function previewing(time: number): Seek {
  return { time, phase: "still" };
}

// The user chose `time`. `undecodable` is the message of an earlier
// recording of the camera that this device could not decode.
export function chosen(time: number, undecodable?: string): Seek {
  return undecodable ? { time, phase: "undecodable", message: undecodable } : { time, phase: "loading" };
}

// The video's position moved to `time`. Before the first frame the video
// sits at an earlier time (the start of the recording), which must not
// replace the chosen one.
export function videoAt(seek: Seek, time: number): Seek {
  return seek.phase === "playing" || seek.phase === "waiting" ? { ...seek, time } : seek;
}

// The video shows a frame at `time`.
export function frameShown(seek: Seek, time: number): Seek {
  if (seek.phase === "waiting") return { time, phase: "playing" };
  if (seek.phase === "loading" && Math.abs(time - seek.time) <= FRAME_TOLERANCE_SECONDS) {
    return { time, phase: "playing" };
  }
  return seek;
}

// The video waits for data.
export function stalled(seek: Seek): Seek {
  return seek.phase === "playing" ? { ...seek, phase: "waiting" } : seek;
}

export function failed(seek: Seek, message: string, undecodable: boolean): Seek {
  return { time: seek.time, phase: undecodable ? "undecodable" : "failed", message };
}

// The picture of the recording at `time` shows over the video.
export function showsStill(seek: Seek | undefined): boolean {
  return seek !== undefined && seek.phase !== "playing" && seek.phase !== "waiting";
}
