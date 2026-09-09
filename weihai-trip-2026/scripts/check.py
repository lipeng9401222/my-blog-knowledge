#!/usr/bin/env python3
"""Static QA: emoji scan, tag balance, external link whitelist."""
import re

P = "/Users/juanjuan/Projects/personal/myknowledge/weihai-trip-2026/index.html"
html = open(P, encoding="utf-8").read()

# 1) emoji scan (pictographs only; U+2190-21FF arrows are typography, not emoji)
emoji_pat = re.compile(
    "[\U0001F000-\U0001FAFF\U00002600-\U000026FF\U00002700-\U000027BF\U0001F1E6-\U0001F1FF\U00002B00-\U00002BFF\U0001F900-\U0001F9FF\uFE0F]"
)
hits = emoji_pat.findall(html)
print(f"emoji: {'FAIL ' + str(hits[:10]) if hits else 'PASS (none)'}")

# 2) tag balance
for tag in ["html", "head", "body", "style", "script", "section", "div", "figure", "svg", "ul", "li", "footer", "header", "nav", "a", "span", "p", "h1", "h2", "h3", "h4"]:
    o = len(re.findall(rf"<{tag}[\s>]", html))
    c = len(re.findall(rf"</{tag}>", html))
    flag = "ok" if o == c else "<<< MISMATCH"
    if o != c:
        print(f"tag <{tag}>: open={o} close={c} {flag}")
print("tag balance: done (mismatches listed above, none = pass)")

# 3) external links whitelist
allowed = [
    "fonts.googleapis.com", "fonts.gstatic.com", "unpkg.com", "cdnjs.cloudflare.com",
    "www.amap.com", "www.xiaohongshu.com",
]
ext = sorted(set(re.findall(r'https?://([^/"\'\s)]+)', html)))
bad = [d for d in ext if not any(a in d for a in allowed)]
print("external domains:", ext)
print(f"whitelist: {'FAIL ' + str(bad) if bad else 'PASS'}")

# 4) no leftover placeholders / no file:// refs
print("placeholders:", "FAIL" if "%%B64" in html else "PASS")
print("file:// refs:", "FAIL" if "file://" in html else "PASS")
print("size: %.2f MB" % (len(html.encode('utf-8')) / 1024 / 1024))
