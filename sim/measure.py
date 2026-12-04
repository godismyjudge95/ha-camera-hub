"""Runs the simulator's scenarios in agent-browser and prints the timings.

Start sim/server.py first. Example, a slow tablet on Wi-Fi, old and new card:

    .venv/bin/python sim/measure.py --profile "Tablet Wi-Fi" --cpu 6 --build old
    .venv/bin/python sim/measure.py --profile "Tablet Wi-Fi" --cpu 6

The browser runs in its own agent-browser session ("camhub-sim").
"""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
import statistics
import subprocess
import sys
import time

SESSION = "camhub-sim"
HERE = Path(__file__).parent


def browser(*args: str) -> str:
    result = subprocess.run(
        ["agent-browser", *args],
        capture_output=True,
        text=True,
        env={**os.environ, "AGENT_BROWSER_SESSION": SESSION},
        timeout=60,
    )
    if result.returncode:
        raise RuntimeError(result.stderr or result.stdout)
    return result.stdout.strip()


def evaluate(js: str):
    out = browser("eval", js)
    value = json.loads(out)
    return json.loads(value) if isinstance(value, str) and value[:1] in "[{" else value


def run(js: str, timeout: float = 240) -> list[dict]:
    """Starts a scenario in the page and waits until it adds its timings."""
    evaluate(
        "window.sim.clear(); window.__done = false; "
        + js
        + ".then(() => (window.__done = true)); 'started'"
    )
    start = time.monotonic()
    while time.monotonic() - start < timeout:
        if evaluate("window.__done"):
            break
        time.sleep(1)
    return evaluate("JSON.stringify(window.sim.timings)")


def main() -> None:
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    parser.add_argument("--profile", default="Wired")
    parser.add_argument(
        "--cpu", type=float, default=1, help="CPU slowdown, e.g. 6 for an old tablet"
    )
    parser.add_argument("--build", default="", help='"old" for the released card')
    parser.add_argument("--viewport", default="1280x800")
    parser.add_argument(
        "--undecodable", default="", help="regex of streams the browser cannot play"
    )
    args = parser.parse_args()

    width, height = args.viewport.split("x")
    browser("open", f"http://localhost:8124/{'?build=' + args.build if args.build else ''}")
    browser("set", "viewport", width, height)
    # Forget streams a previous run marked undecodable.
    evaluate("localStorage.clear(); location.reload(); 'ok'")
    time.sleep(3)
    profiles = evaluate("JSON.stringify(window.sim.profiles)")
    evaluate(
        "window.sim.control("
        + json.dumps(
            {"settings": {**profiles[args.profile], "undecodable_streams": args.undecodable}}
        )
        + "); 'ok'"
    )
    throttle = None
    if args.cpu > 1:
        throttle = subprocess.Popen(
            [sys.executable, str(HERE / "throttle.py"), str(args.cpu), browser("get", "cdp-url")],
            stdout=subprocess.DEVNULL,
        )
    try:
        time.sleep(8)
        results = {
            "switch": run("window.sim.switchAll()"),
            "rewind": run(
                "window.sim.rewind(10)"
                ".then(() => window.sim.rewind(120))"
                ".then(() => window.sim.rewind(600))"
            ),
            "clip": run("window.sim.openClip()"),
        }
        evaluate(
            "document.querySelector('camera-hub-card').shadowRoot"
            ".querySelector('camera-hub-clip-modal')"
            "?.dispatchEvent(new CustomEvent('clip-close', {bubbles: true, composed: true}));"
            " 'ok'"
        )
        results["doorbell"] = run("window.sim.ring()")
        evaluate("window.sim.control({action: 'end_ring'}); 'ok'")
    finally:
        if throttle:
            throttle.terminate()

    label = f"{args.build or 'new'} · {args.profile} · CPU {args.cpu:g}x"
    print(f"\n{label}")
    for name, timings in results.items():
        values = [t["ms"] for t in timings]
        failed = [t for t in timings if t.get("detail") in ("timed out", "error")]
        if not values:
            print(f"  {name:9} no result")
            continue
        median = statistics.median(values)
        print(
            f"  {name:9} median {median:6.0f} ms  max {max(values):6.0f} ms"
            f"  n={len(values)}  failed={len(failed)}"
        )
        for timing in timings:
            print(f"      {timing['what']:28} {timing['ms']:6} ms  {timing.get('detail') or ''}")


if __name__ == "__main__":
    main()
