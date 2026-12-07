"""Generates share images from the project photos. Run: python scripts/make-og.py
Outputs: public/og/{locale}-{page}.jpg (1200x630, link previews for WhatsApp/Instagram DM/Facebook/X),
         public/apple-touch-icon.png, share-kit/*.jpg (Instagram story 1080x1920 and post 1080x1350).
Only no-face photos from src/assets (see docs/reference/image-inventory.md). Black/white text over photography.
Text below mirrors src/data/i18n.ts: update both when copy changes. Needs: pip install pillow fonttools brotli."""
import io, os
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = lambda *p: os.path.join(ROOT, "src", "assets", *p)
FONT_SRC = os.path.join(ROOT, "node_modules", "@fontsource-variable", "inter", "files", "inter-latin-wght-normal.woff2")
LOGO = A("brand", "logo-mark-dark.png")        # transparent, white hut: for dark photo backgrounds
LOGO_LIGHT = A("brand", "logo-mark.png")       # for the white app icon

def font(weight, size):
    f = TTFont(FONT_SRC); f.flavor = None
    inst = instancer.instantiateVariableFont(f, {"wght": weight})
    buf = io.BytesIO(); inst.save(buf); buf.seek(0)
    return ImageFont.truetype(buf, size)

# Sharpest available photos, no close-up faces. (photo, vertical focus 0..1)
H = lambda n: A("hero", f"hero-{n}.jpg")
V = lambda n: A("venue", f"venue-{n}.jpg")
PHOTOS = {
    "home": (H("table-23-seafood-dishes"), 0.35),
    "packages": (H("grilled-fish-plate"), 0.62),
    "group": (H("waiter-holding-plates"), 0.5),
    "agent": (H("waiter-grilled-fish-tray"), 0.5),
    "reserve": (V("sunset-pink-sky-flag-beach"), 0.55),
    "faq": (H("grilled-clams-plate"), 0.4),
    "about": (V("sunset-pink-sky-flag-beach"), 0.55),
    "map": (V("sunset-pink-sky-flag-beach"), 0.55),
    "gallery": (H("grilled-lobster-plate"), 0.45),
    "reviews": (H("signature-crab"), 0.5),
    "contact": (H("chicken-black-pepper"), 0.6),
    "romantic": (V("sunset-swing-beach-edited"), 0.55),
    "events": (V("sunset-dinner-tables-golden-sky"), 0.6),
}
TEXT = {
 "id": {
  "home": ("Sunset di depan meja Anda.", "Seafood bakar, kaki di pasir, tarian Bali."),
  "packages": ("Pilih malam Anda.", "Paket seafood Jimbaran, harga dalam Rupiah."),
  "group": ("Makan malam rombongan.", "Sunset, meja panjang, tarian Bali."),
  "agent": ("Untuk agen & pemandu.", "Kirim jadwal, kami balas lewat WhatsApp."),
  "reserve": ("Pesan meja sunset.", "Tanggal, tamu, paket. Terkirim ke WhatsApp."),
  "faq": ("Pertanyaan umum.", "Jam buka, reservasi, harga, pembayaran."),
  "about": ("Kaki di pasir. Laut di depan meja.", "Pantai Kedonganan, Jimbaran Bay."),
  "map": ("Kedonganan, Jimbaran Bay.", "Buka setiap hari 10.00–23.00."),
  "gallery": ("Suasana malam kami.", "Foto asli dari pantai dan meja kami."),
  "reviews": ("Kata tamu kami.", "Kutipan asli, lengkap dengan sumbernya."),
  "contact": ("Hubungi kami.", "WhatsApp 0819-9911-7551"),
  "romantic": ("Candle light dinner di pantai.", "Lilin, laut, dan sunset di depan meja."),
  "events": ("Acara di pantai.", "Ulang tahun, welcome, gala, gathering."),
 },
 "en": {
  "home": ("Sunset at your table.", "Grilled seafood, feet in the sand, Balinese dance."),
  "packages": ("Choose your evening.", "Jimbaran seafood packages, prices in Rupiah."),
  "group": ("Group dinner on the beach.", "Sunset, long tables, Balinese dance."),
  "agent": ("For agents & guides.", "Send your schedule, we reply on WhatsApp."),
  "reserve": ("Book a sunset table.", "Date, guests, package. Sent to WhatsApp."),
  "faq": ("Good to know.", "Hours, booking, prices, payment."),
  "about": ("Feet in the sand. Sea at your table.", "Kedonganan beach, Jimbaran Bay."),
  "map": ("Kedonganan, Jimbaran Bay.", "Open daily 10:00–23:00."),
  "gallery": ("Our evenings.", "Real photos from our beach and tables."),
  "reviews": ("What our guests say.", "Real quotes, with their sources."),
  "contact": ("Contact us.", "WhatsApp +62 819 9911 7551"),
  "romantic": ("Candle light dinner on the beach.", "Candles, sea and sunset at your table."),
  "events": ("Events on the beach.", "Birthday, welcome, gala, gatherings."),
 },
}

def cover(img, w, h, fy=0.5):
    r = max(w / img.width, h / img.height)
    img = img.resize((round(img.width * r), round(img.height * r)), Image.LANCZOS)
    x = (img.width - w) // 2; y = round((img.height - h) * fy)
    return img.crop((x, y, x + w, y + h))

def gradient(w, h, top_alpha, bottom_alpha, start):
    g = Image.new("L", (1, h))
    for y in range(h):
        t = 0 if y < start else (y - start) / (h - start)
        g.putpixel((0, y), round(top_alpha + (bottom_alpha - top_alpha) * t ** 1.4))
    return g.resize((w, h))

def wrap(draw, text, fnt, maxw):
    words, lines, cur = text.split(), [], ""
    for wd in words:
        t = (cur + " " + wd).strip()
        if draw.textlength(t, font=fnt) <= maxw: cur = t
        else: lines.append(cur); cur = wd
    return lines + [cur]

def shade(w, h):
    """Black overlay: strong on the left and bottom (where the text sits), light on the rest of the photo."""
    xs = Image.new("L", (w, 1)); ys = Image.new("L", (1, h))
    for x in range(w): xs.putpixel((x, 0), round(150 * max(0, 1 - x / (w * 0.75)) ** 1.2))
    for y in range(h): ys.putpixel((0, y), round(max(205 * max(0, (y / h - 0.42) / 0.58) ** 1.15, 105 * max(0, 1 - y / (h * 0.38)))))
    a, b = xs.resize((w, h)), ys.resize((w, h))
    base = Image.new("L", (w, h), 6)
    from PIL import ImageChops
    return ImageChops.lighter(ImageChops.lighter(a, b), base)

def brand(im, pad, px):
    """New logo with the name beside it."""
    lg = Image.open(LOGO).convert("RGBA").resize((px, px), Image.LANCZOS)
    im.paste(lg, (pad, pad - px // 10), lg)
    d = ImageDraw.Draw(im); x = pad + px + round(px * 0.16); mid = pad - px // 10 + px // 2
    d.text((x, mid + 2), "New Dewata Cafe", font=font(700, round(px * 0.30)), fill="white", anchor="ls")
    d.text((x, mid + round(px * 0.09)), "Seafood Restaurant & Bar", font=font(500, round(px * 0.17)), fill=(232, 232, 232), anchor="la")

def make(path_photo, title, sub, w, h, big, pad, logo_px, cta=None, focus=0.5):
    im = cover(Image.open(path_photo).convert("RGB"), w, h, focus)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.4, percent=60, threshold=2))
    im = Image.composite(Image.new("RGB", (w, h), (0, 0, 0)), im, shade(w, h))
    brand(im, pad, logo_px)
    d = ImageDraw.Draw(im)
    ft, fs = font(750, big), font(450, round(big * 0.38))
    lines = wrap(d, title, ft, w - pad * 2)
    # balance: narrow the measure while the line count stays the same, so no word sits alone
    maxw = w - pad * 2
    while len(lines) > 1 and maxw > w * 0.35 and len(wrap(d, title, ft, maxw - 20)) == len(lines):
        maxw -= 20; lines = wrap(d, title, ft, maxw)
    bh = round(big * 0.38) * 2 + 8
    sub_h = round(big * 0.38) + 28
    y = h - pad - (bh + round(big * 0.5) if cta else 0) - sub_h - len(lines) * round(big * 1.04)
    for ln in lines:
        d.text((pad, y), ln, font=ft, fill="white"); y += round(big * 1.04)
    d.text((pad, y + 22), sub, font=fs, fill=(244, 244, 244))
    if cta:
        fc = font(600, round(big * 0.38)); tw = d.textlength(cta, font=fc)
        bx = pad; by = h - pad - bh
        d.rounded_rectangle((bx, by, bx + tw + 70, by + bh), radius=bh // 2, fill="white")
        d.text((bx + 35, by + bh // 2), cta, font=fc, fill="black", anchor="lm")
    return im

os.makedirs(os.path.join(ROOT, "public", "og"), exist_ok=True)
os.makedirs(os.path.join(ROOT, "share-kit"), exist_ok=True)
for loc in ("id", "en"):
    for page, (title, sub) in TEXT[loc].items():
        im = make(PHOTOS[page][0], title, sub, 1200, 630, 78, 60, 150, focus=PHOTOS[page][1])
        out = os.path.join(ROOT, "public", "og", f"{loc}-{page}.jpg")
        im.save(out, "JPEG", quality=90, subsampling=0, optimize=True, progressive=True)
        print(out, os.path.getsize(out) // 1024, "KB")
CTA = {"id": "WhatsApp 0819-9911-7551", "en": "WhatsApp +62 819 9911 7551"}
for loc in ("id", "en"):
    for page in ("home", "packages", "group", "romantic", "events"):
        title, sub = TEXT[loc][page]
        story = make(PHOTOS[page][0], title, sub, 1080, 1920, 100, 90, 190, cta=CTA[loc])
        story.save(os.path.join(ROOT, "share-kit", f"instagram-story-{page}-{loc}.jpg"), "JPEG", quality=88, optimize=True)
        post = make(PHOTOS[page][0], title, sub, 1080, 1350, 96, 72, 180, cta=CTA[loc])
        post.save(os.path.join(ROOT, "share-kit", f"instagram-post-{page}-{loc}.jpg"), "JPEG", quality=88, optimize=True)
icon = Image.new("RGB", (180, 180), "white")
mark = Image.open(LOGO_LIGHT).convert("RGBA").resize((164, 164), Image.LANCZOS)
icon.paste(mark, (8, 8), mark)
icon.save(os.path.join(ROOT, "public", "apple-touch-icon.png"), "PNG")
print("done")
