#!/usr/bin/env python3
"""Trim watermark (bottom strip) + optional baked black frame, resize, save as JPEG."""
import glob
import os
from PIL import Image

IMG = "/Users/juanjuan/Projects/personal/myknowledge/weihai-trip-2026/images"

JOBS = [
    ("山东威海环海路滨海公路", "hero.jpg", 1280, 72),
    ("山东荣成布鲁威斯号", "blueways.jpg", 1080, 68),
    ("山东威海海驴岛", "hailvdao.jpg", 1080, 68),
    ("山东威海鸡鸣岛", "jimingdao.jpg", 1080, 68),
    ("山东威海合庆码头", "heqing.jpg", 1080, 68),
    ("山东威海英租时期", "siyanlou.jpg", 1080, 68),
    ("韩式土豆脊骨汤锅", "food.jpg", 1080, 68),
]


def detect_black_frame(im, thresh=12, max_frac=0.10):
    """Return (l, t, r, b) border sizes of a near-uniform black frame baked into the image."""
    gray = im.convert("L")
    w, h = gray.size
    px = gray.load()
    max_b = int(h * max_frac)
    max_r = int(w * max_frac)

    def row_dark(y):
        return sum(px[x, y] for x in range(0, w, 8)) / (w // 8) < thresh

    def col_dark(x):
        return sum(px[x, y] for y in range(0, h, 8)) / (h // 8) < thresh

    t = 0
    while t < max_b and row_dark(t):
        t += 1
    b = 0
    while b < max_b and row_dark(h - 1 - b):
        b += 1
    l = 0
    while l < max_r and col_dark(l):
        l += 1
    r = 0
    while r < max_r and col_dark(w - 1 - r):
        r += 1
    return l, t, r, b


for prefix, out, width, q in JOBS:
    src = glob.glob(os.path.join(IMG, prefix + "*.png"))[0]
    im = Image.open(src).convert("RGB")
    w, h = im.size
    # 1) remove baked black frame if any
    l, t, r, b = detect_black_frame(im)
    if l or t or r or b:
        im = im.crop((l, t, w - r, h - b))
        w, h = im.size
        print(f"{out}: black frame removed l={l} t={t} r={r} b={b}")
    # 2) cut bottom 10% (watermark zone), keep top
    im = im.crop((0, 0, w, int(h * 0.90)))
    # 3) resize
    w, h = im.size
    nw = width
    nh = int(h * width / w)
    im = im.resize((nw, nh), Image.LANCZOS)
    im.save(os.path.join(IMG, out), "JPEG", quality=q, optimize=True)
    print(f"{out}: {nw}x{nh} q{q} <- {os.path.basename(src)}")
print("done")
