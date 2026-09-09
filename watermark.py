import sys
from PIL import Image, ImageDraw, ImageFont

SRC = sys.argv[1]
OUT = sys.argv[2]
TEXT = sys.argv[3] if len(sys.argv) > 3 else "仅供中介办理房产业务使用，他用无效"

img = Image.open(SRC).convert("RGBA")
W, H = img.size

font_size = max(30, W // 26)
font = ImageFont.truetype("/System/Library/Fonts/STHeiti Medium.ttc", font_size)

diag = int((W * W + H * H) ** 0.5) + font_size * 4
canvas = Image.new("RGBA", (diag, diag), (0, 0, 0, 0))
d = ImageDraw.Draw(canvas)
bbox = d.textbbox((0, 0), TEXT, font=font)
tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]

step_y = int(font_size * 3.5)
gap_x = int(font_size * 1.5)
row = 0
y = 0
while y < diag:
    x = -((row % 2) * (tw + gap_x) // 2)
    while x < diag:
        d.text((x, y), TEXT, font=font, fill=(100, 100, 100, 118))
        x += tw + gap_x
    y += step_y
    row += 1

canvas = canvas.rotate(28, resample=Image.BICUBIC)
cw, ch = canvas.size
overlay = canvas.crop(((cw - W) // 2, (ch - H) // 2, (cw - W) // 2 + W, (ch - H) // 2 + H))

out = Image.alpha_composite(img, overlay).convert("RGB")
out.save(OUT, quality=92)
print("saved:", OUT, out.size)
