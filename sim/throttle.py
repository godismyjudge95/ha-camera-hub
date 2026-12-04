"""Slows the CPU of a Chrome page, to copy a slow tablet in the simulator.

It stays connected while it runs, because Chrome ends the throttling when the
DevTools connection closes. Stop it with Ctrl+C.

Usage: .venv/bin/python sim/throttle.py <rate> <devtools websocket URL>
       (agent-browser get cdp-url prints the URL of its browser)
"""

import asyncio
import json
import sys

import aiohttp


async def main(rate: float, url: str) -> None:
    async with aiohttp.ClientSession() as session, session.ws_connect(url, max_msg_size=0) as ws:
        next_id = 0

        async def call(
            method: str, params: dict | None = None, session_id: str | None = None
        ) -> dict:
            nonlocal next_id
            next_id += 1
            message = {"id": next_id, "method": method, "params": params or {}}
            if session_id:
                message["sessionId"] = session_id
            await ws.send_str(json.dumps(message))
            async for reply in ws:
                data = json.loads(reply.data)
                if data.get("id") == next_id:
                    return data.get("result", {})
            return {}

        targets = (await call("Target.getTargets"))["targetInfos"]
        pages = [t for t in targets if t["type"] == "page" and "8124" in t["url"]] or [
            t for t in targets if t["type"] == "page"
        ]
        for page in pages:
            attached = await call(
                "Target.attachToTarget", {"targetId": page["targetId"], "flatten": True}
            )
            await call("Emulation.setCPUThrottlingRate", {"rate": rate}, attached["sessionId"])
            print(f"CPU {rate}x slower: {page['url']}", flush=True)
        while True:
            await asyncio.sleep(3600)


if __name__ == "__main__":
    asyncio.run(main(float(sys.argv[1]), sys.argv[2]))
