import sys
from PIL import Image

def pixelate(img, box, block=28):
    x0, y0, x1, y1 = [int(v) for v in box]
    region = img.crop((x0, y0, x1, y1))
    w, h = region.size
    small = region.resize((max(1, w // block), max(1, h // block)), Image.BILINEAR)
    img.paste(small.resize((w, h), Image.NEAREST), (x0, y0))

def red_box(img):
    small = img.convert("RGB").resize((img.width // 4, img.height // 4))
    px = small.load()
    xs, ys = [], []
    for y in range(small.height):
        for x in range(small.width):
            r, g, b = px[x, y]
            if r > 180 and g < 90 and b < 90:
                xs.append(x); ys.append(y)
    return (min(xs) * 4, min(ys) * 4, max(xs) * 4, max(ys) * 4)

def rel(box, rx0, ry0, rx1, ry1, pad=6):
    x0, y0, x1, y1 = box
    return (x0 + rx0 * (x1 - x0) - pad, y0 + ry0 * (y1 - y0) - pad,
            x0 + rx1 * (x1 - x0) + pad, y0 + ry1 * (y1 - y0) + pad)

img1 = Image.open(sys.argv[1]).convert("RGB")
rb = red_box(img1)
W, H = img1.size
regions1 = [
    rel(rb, 0.00, 0.385, 0.97, 0.515),
    rel(rb, 0.00, 0.515, 0.84, 0.645),
    rel(rb, 0.00, 0.645, 0.89, 0.775),
    rel(rb, 0.00, 0.775, 0.74, 0.905),
    (0.655 * W, 0.640 * H, 0.965 * W, 0.690 * H),
]
for r in regions1:
    pixelate(img1, r)
img1.save(sys.argv[3])

img2 = Image.open(sys.argv[2]).convert("RGB")
W, H = img2.size
regions2 = [
    (0.360 * W, 0.012 * H, 0.950 * W, 0.152 * H),
    (0.145 * W, 0.408 * H, 0.670 * W, 0.502 * H),
]
for r in regions2:
    pixelate(img2, r)
img2.save(sys.argv[4])
print("saved", sys.argv[3], sys.argv[4])
