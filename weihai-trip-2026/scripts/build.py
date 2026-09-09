#!/usr/bin/env python3
"""Inject base64 images into template.html -> index.html (single file)."""
import base64
import os

ROOT = "/Users/juanjuan/Projects/personal/myknowledge/weihai-trip-2026"
IMG = os.path.join(ROOT, "images")

MAP = {
    "%%B64_HERO%%": "hero.jpg",
    "%%B64_BLUEWAYS%%": "blueways.jpg",
    "%%B64_HAILVDAO%%": "hailvdao.jpg",
    "%%B64_JIMINGDAO%%": "jimingdao.jpg",
    "%%B64_HEQING%%": "heqing.jpg",
    "%%B64_SIYANLOU%%": "siyanlou.jpg",
    "%%B64_FOOD%%": "food.jpg",
}

with open(os.path.join(ROOT, "template.html"), encoding="utf-8") as f:
    html = f.read()

for ph, fn in MAP.items():
    with open(os.path.join(IMG, fn), "rb") as f:
        b64 = "data:image/jpeg;base64," + base64.b64encode(f.read()).decode()
    n = html.count(ph)
    html = html.replace(ph, b64)
    print(f"{fn}: {n} occurrence(s) injected")

left = [k for k in MAP if k in html]
print("leftover placeholders:", left if left else "none")

out = os.path.join(ROOT, "index.html")
with open(out, "w", encoding="utf-8") as f:
    f.write(html)
print(f"index.html: {os.path.getsize(out)/1024/1024:.2f} MB")
