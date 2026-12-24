"""Bakes the title into logo.png. Needs Pillow, fonttools and Bowlby One (SIL Open Font License).
Usage: python3 design/logo.py path/to/bowlby-one-latin-400-normal.woff"""
import io, sys
from fontTools.ttLib import TTFont
from PIL import Image, ImageChops, ImageDraw, ImageFont
f = TTFont(sys.argv[1]); f.flavor = None; b = io.BytesIO(); f.save(b)
rgb = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
RAMP = ['#fffbe0', '#fff0ae', '#ffe173', '#ffd23f', '#ffb52c', '#f58a2a', '#e8603a']
LETTERS = [('R', 34, 7, 0), ('u', 34, -5, 3), ('m', 34, 4, 1), ('p', 34, -6, 3), ('u', 34, 6, 0), ('s', 36, -8, 2)]  # letter, size, tilt, drop
mask = Image.new('L', (260, 80), 0); x = 12
for ch, n, tilt, drop in LETTERS:
    m = Image.new('L', (90 * 4, 90 * 4), 0); ImageDraw.Draw(m).text((60, 240), ch, font=ImageFont.truetype(io.BytesIO(b.getvalue()), n * 4), fill=255, anchor='ls')
    m = m.rotate(tilt, Image.BICUBIC, center=(120, 200)).resize((90, 90), Image.LANCZOS).point(lambda v: 255 if v > 120 else 0)
    l, _, r, _ = m.getbbox(); m = m.crop((l, 0, r, 80)); mask.paste(255, (x, drop - 12), m); x += m.width + 1
l, t, r, bt = mask.getbbox(); mask = ImageChops.offset(mask.crop((l - 6, t - 6, r + 6, bt + 9)), 0, 0); w, h = mask.size
face = Image.new('RGB', (w, h))
for y in range(h): ImageDraw.Draw(face).line([(0, y), (w, y)], fill=rgb(RAMP[min(6, max(0, (y - 6) * 7 // (h - 15)))]))
grow = lambda m: ImageChops.lighter(ImageChops.lighter(ImageChops.lighter(m, ImageChops.offset(m, 1, 0)), ImageChops.offset(m, -1, 0)), ImageChops.lighter(ImageChops.offset(m, 0, 1), ImageChops.offset(m, 0, -1)))
blue = grow(grow(mask)); drop = blue
for i in (1, 2, 3): drop = ImageChops.lighter(drop, ImageChops.offset(blue, 0, i))
ink = grow(drop); shine = ImageChops.subtract(mask, ImageChops.offset(mask, 0, 1))
img = Image.new('RGBA', (w, h), (0, 0, 0, 0))
for m, c in ((ink, '#17101f'), (drop, '#5d1a5c'), (blue, '#d8304a')): img.paste(rgb(c) + (255,), (0, 0), m)
img.paste(face, (0, 0), mask); img.paste((255, 255, 255, 255), (0, 0), shine); img.save('logo.png'); print(img.size)
