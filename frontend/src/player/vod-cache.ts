// Downloads of recording playlists and segments, shared by the players and
// by prefetching. Frigate takes more than a second for each recording
// request, so a touch on an alert, or an open timeline, starts the
// downloads before the player asks for them.
//
// A request that is still running is shared, not repeated. Finished
// downloads stay a short time: playlists of a window that reaches now
// change as Frigate records, older ones do not.

import { type MediaPlaylist, parseMediaPlaylist, segmentIndexAt, segmentUrl } from "./hls";

const KEEP_MS = 60_000;
const MAX_BYTES = 24 * 1024 * 1024;

interface Entry {
  bytes: Promise<ArrayBuffer>;
  at: number;
  size: number;
}

// A request without the signature, so a signed URL renewed later still finds
// the same entry.
function cacheKey(url: string): string {
  const parsed = new URL(url, location.href);
  parsed.searchParams.delete("authSig");
  return parsed.toString();
}

export class VodCache {
  private readonly entries = new Map<string, Entry>();

  constructor(private readonly now: () => number = Date.now) {}

  // The bytes at `url`. A failed download is not kept. A download started
  // with a signal stops when the signal aborts (its player closed), so it
  // does not take the bandwidth from the next one.
  fetch(url: string, signal?: AbortSignal): Promise<ArrayBuffer> {
    this.expire();
    const key = cacheKey(url);
    const cached = this.entries.get(key);
    if (cached) return cached.bytes;
    const bytes = fetchBytes(url, signal);
    const entry: Entry = { bytes, at: this.now(), size: 0 };
    this.entries.set(key, entry);
    bytes.then(
      (data) => {
        entry.size = data.byteLength;
        this.trim();
      },
      () => {
        if (this.entries.get(key) === entry) this.entries.delete(key);
      },
    );
    return bytes;
  }

  private expire(): void {
    const now = this.now();
    for (const [key, entry] of this.entries) {
      if (now - entry.at > KEEP_MS) this.entries.delete(key);
    }
  }

  // Oldest first, until the kept downloads fit in MAX_BYTES.
  private trim(): void {
    let total = 0;
    for (const entry of this.entries.values()) total += entry.size;
    for (const [key, entry] of this.entries) {
      if (total <= MAX_BYTES) break;
      total -= entry.size;
      this.entries.delete(key);
    }
  }
}

async function fetchBytes(url: string, signal?: AbortSignal): Promise<ArrayBuffer> {
  let response: Response;
  try {
    response = await fetch(url, { signal });
  } catch (error) {
    if ((error as { name?: string }).name === "AbortError") throw error;
    throw new Error(`Could not reach Home Assistant to load the recording (${(error as Error).message})`);
  }
  if (!response.ok) {
    throw new Error(
      response.status === 404 ? "There is no recording for this time" : `A part of the recording did not load (HTTP ${response.status})`,
    );
  }
  return response.arrayBuffer();
}

export const vodCache = new VodCache();

export async function loadPlaylist(url: string, signal?: AbortSignal): Promise<MediaPlaylist> {
  const bytes = await vodCache.fetch(url, signal);
  return parseMediaPlaylist(new TextDecoder().decode(bytes));
}

// Starts the downloads a player needs to show `startAt` seconds into the
// recording at `playlistUrl`: the playlist, then its init segment and the
// segment at that time, at the same time. `signal` stops them, for example
// when the user touches another time.
export async function prefetchRecording(playlistUrl: string, startAt = 0, signal?: AbortSignal): Promise<void> {
  const playlist = await loadPlaylist(playlistUrl, signal);
  const index = segmentIndexAt(playlist.segments, startAt);
  const downloads = [vodCache.fetch(segmentUrl(playlistUrl, playlist.initUri), signal)];
  if (index >= 0) downloads.push(vodCache.fetch(segmentUrl(playlistUrl, playlist.segments[index].uri), signal));
  await Promise.all(downloads);
}
