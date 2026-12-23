// Decides which recording segments to download, and in which order, for the
// play position of a VodPlayer.
//
// Frigate takes more than a second for each request and a segment is a few
// megabytes, so on a slow link the first picture after a seek waits for the
// whole segment at the new position. That segment downloads first and
// alone: two downloads at once share the bandwidth, and the first arrives
// later. The next segment downloads only after the one before it is in the
// buffer. A seek to a segment that is neither in the buffer nor
// downloading aborts the running download instead of waiting for it.

import { type Segment, segmentIndexAt } from "./hls";

export interface SegmentIO {
  // The play position, in seconds from the start of the recording.
  position(): number;
  download(index: number, signal: AbortSignal): Promise<ArrayBuffer>;
  // Puts a downloaded segment in the buffer.
  append(index: number, data: ArrayBuffer): Promise<void>;
  // A segment is in the buffer.
  onLoaded(index: number): void;
  onError(error: unknown, index: number): void;
}

interface Run {
  abort: AbortController;
  // The segment this run downloads or appends now.
  current?: number;
}

export class SegmentLoader {
  private readonly loaded = new Set<number>();
  private run?: Run;
  private closed = false;

  constructor(
    private readonly segments: Segment[],
    private readonly io: SegmentIO,
    private readonly aheadSeconds: number,
  ) {}

  isLoaded(index: number): boolean {
    return this.loaded.has(index);
  }

  // The play position changed or moved on: load what it needs. A run that
  // works on another segment than the one the position needs is stale.
  update(): void {
    if (this.closed) return;
    const needed = segmentIndexAt(this.segments, this.io.position());
    const run = this.run;
    if (run) {
      if (needed < 0 || this.loaded.has(needed) || run.current === needed) return;
      run.abort.abort();
    }
    void this.start();
  }

  // The buffer dropped these segments (trimmed): they load again when needed.
  forget(drop: (segment: Segment) => boolean): void {
    for (const index of [...this.loaded]) {
      if (drop(this.segments[index])) this.loaded.delete(index);
    }
  }

  close(): void {
    this.closed = true;
    this.run?.abort.abort();
  }

  // The first segment from the play position, within the time ahead, that
  // is not in the buffer.
  private next(): number | undefined {
    const time = this.io.position();
    const first = segmentIndexAt(this.segments, time);
    if (first < 0) return undefined;
    for (let i = first; i < this.segments.length; i++) {
      if (i > first && this.segments[i].start > time + this.aheadSeconds) return undefined;
      if (!this.loaded.has(i)) return i;
    }
    return undefined;
  }

  private async start(): Promise<void> {
    const run: Run = { abort: new AbortController() };
    this.run = run;
    try {
      for (let index = this.next(); index !== undefined; index = this.next()) {
        run.current = index;
        const data = await this.io.download(index, run.abort.signal);
        if (run.abort.signal.aborted || this.closed) return;
        await this.io.append(index, data);
        this.loaded.add(index);
        this.io.onLoaded(index);
        if (run.abort.signal.aborted || this.closed) return;
      }
    } catch (error) {
      if (!run.abort.signal.aborted && !this.closed) this.io.onError(error, run.current ?? -1);
    } finally {
      if (this.run === run) this.run = undefined;
    }
  }
}
