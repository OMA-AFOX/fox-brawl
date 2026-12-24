"""Bakes the title into logo.png, and logo-small.png for phones. Needs Pillow, fonttools and Bowlby One (SIL Open Font License).
Usage: python3 design/logo.py path/to/bowlby-one-latin-400-normal.woff"""
import io, sys
from fontTools.ttLib import TTFont
from PIL import Image, ImageChops, ImageDraw, ImageFont
f = TTFont(sys.argv[1]); f.flavor = None; b = io.BytesIO(); f.save(b)
rgb = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
RAMP = ['#fffbe0', '#fff0ae', '#ffe173', '#ffd23f', '#ffb52c', '#f58a2a', '#e8603a']
# letter, tilt, drop. The o has a fox's ears
LETTERS = [('F', 6, 0), ('o', 0, 4), ('x', -7, 1), None, ('B', 5, 0), ('r', -4, 3), ('a', 5, 1), ('w', -4, 3), ('l', 6, 0)]
def bake(n, out):
    mask = Image.new('L', (400, 100), 0); x = 12
    for item in LETTERS:
        if not item: x += n // 3; continue
        ch, tilt, drop = item; m = Image.new('L', (480, 480), 0); d = ImageDraw.Draw(m); d.text((120, 280), ch, font=ImageFont.truetype(io.BytesIO(b.getvalue()), n * 4), fill=255, anchor='ls')
        if ch == 'o':
            l, t, r, bt = m.getbbox(); w = r - l; h = bt - t
            for side in (-1, 1): d.polygon([((l + r) / 2 + side * w * p, t + h * q) for p, q in ((0.49, 0.42), (0.47, -0.34), (0.13, 0.06))], fill=255)
            d.ellipse([l + w * 0.33, t + h * 0.3, r - w * 0.33, bt - h * 0.24], fill=0)
        m = m.rotate(tilt, Image.BICUBIC, center=(180, 230)).resize((120, 120), Image.LANCZOS).point(lambda v: 255 if v > 120 else 0)
        l, _, r, _ = m.getbbox(); m = m.crop((l, 0, r, 100)); mask.paste(255, (x, drop), m); x += m.width + (3 if ch in 'Fo' else 1)
    l, t, r, bt = mask.getbbox(); mask = ImageChops.offset(mask.crop((l - 6, t - 6, r + 6, bt + 9)), 0, 0); w, h = mask.size
    face = Image.new('RGB', (w, h))
    for y in range(h): ImageDraw.Draw(face).line([(0, y), (w, y)], fill=rgb(RAMP[min(6, max(0, (y - 6) * 7 // (h - 15)))]))
    grow = lambda m: ImageChops.lighter(ImageChops.lighter(ImageChops.lighter(m, ImageChops.offset(m, 1, 0)), ImageChops.offset(m, -1, 0)), ImageChops.lighter(ImageChops.offset(m, 0, 1), ImageChops.offset(m, 0, -1)))
    blue = grow(grow(mask)); drop = blue
    for i in (1, 2, 3): drop = ImageChops.lighter(drop, ImageChops.offset(blue, 0, i))
    ink = grow(drop); shine = ImageChops.subtract(mask, ImageChops.offset(mask, 0, 1))
    img = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    for m, c in ((ink, '#17101f'), (drop, '#5d1a5c'), (blue, '#d8304a')): img.paste(rgb(c) + (255,), (0, 0), m)
    img.paste(face, (0, 0), mask); img.paste((255, 255, 255, 255), (0, 0), shine); img.save(out); print(out, img.size)
bake(34, 'logo.png')
bake(26, 'logo-small.png')
