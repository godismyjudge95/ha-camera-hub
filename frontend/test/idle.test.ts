import { describe, expect, test } from "bun:test";

import { IdleTimer } from "../src/idle";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe("IdleTimer", () => {
  test("calls back after the timeout", async () => {
    let calls = 0;
    const timer = new IdleTimer(() => calls++);
    timer.setTimeout(0.02);
    await wait(40);
    expect(calls).toBe(1);
  });

  test("a restart moves the call back", async () => {
    let calls = 0;
    const timer = new IdleTimer(() => calls++);
    timer.setTimeout(0.03);
    await wait(20);
    timer.restart();
    await wait(20);
    expect(calls).toBe(0);
    await wait(30);
    expect(calls).toBe(1);
  });
});
