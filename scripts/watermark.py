"""Stamps the logo on every photo so it cannot be claimed by others (owner request). Run: python scripts/watermark.py
Reads the clean files in photo-originals/ and writes the stamped copies to the same path under src/assets/,
so it is safe to run again. New photo: put it in photo-originals/<folder>/ and run this.
The logo sits low in the middle because the site crops photos (object-cover); a corner mark would be cut off.
Needs: pip install pillow"""
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "photo-originals")
OUT = os.path.join(ROOT, "src", "assets")
LOGO = Image.open(os.path.join(OUT, "brand", "logo-mark-dark.png")).convert("RGBA")
LOGO = LOGO.crop(LOGO.getbbox())

SIZE = 0.24     # logo width, share of the photo's shorter side
OPACITY = 0.55
CENTER_Y = 0.58  # vertical centre of the logo, share of the photo's height

count = 0
for folder, _, files in os.walk(SRC):
    for name in files:
        if not name.lower().endswith((".jpg", ".jpeg", ".png")):
            continue
        path = os.path.join(folder, name)
        im = Image.open(path)
        icc = im.info.get("icc_profile")
        im = im.convert("RGB")
        w = round(min(im.size) * SIZE)
        mark = LOGO.resize((w, round(w * LOGO.height / LOGO.width)), Image.LANCZOS)
        mark.putalpha(mark.getchannel("A").point(lambda a: round(a * OPACITY)))
        im.paste(mark, ((im.width - mark.width) // 2, round(im.height * CENTER_Y - mark.height / 2)), mark)
        out = os.path.join(OUT, os.path.relpath(path, SRC))
        os.makedirs(os.path.dirname(out), exist_ok=True)
        im.save(out, quality=92, optimize=True, icc_profile=icc)
        count += 1
print(count, "photos stamped")
