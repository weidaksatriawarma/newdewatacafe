"""Generates share images from the project photos. Run: python scripts/make-og.py
Outputs: public/og/{locale}-{page}.jpg (1200x630, link previews for WhatsApp/Instagram DM/Facebook/X),
         public/apple-touch-icon.png, share-kit/*.jpg (Instagram story 1080x1920 and post 1080x1350).
Only no-face photos from src/assets (see docs/reference/image-inventory.md). Black/white text over photography.
Text below mirrors src/data/i18n.ts: update both when copy changes. Needs: pip install pillow fonttools brotli."""
import io, os
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = lambda *p: os.path.join(ROOT, "src", "assets", *p)
FONT_SRC = os.path.join(ROOT, "node_modules", "@fontsource-variable", "inter", "files", "inter-latin-wght-normal.woff2")
LOGO = A("brand", "brand-logo-new-dewata-cafe-300px.jpg")

def font(weight, size):
    f = TTFont(FONT_SRC); f.flavor = None
    inst = instancer.instantiateVariableFont(f, {"wght": weight})
    buf = io.BytesIO(); inst.save(buf); buf.seek(0)
    return ImageFont.truetype(buf, size)

PHOTOS = {
    "home": A("venue", "venue-sunset-pink-sky-flag-beach.jpg"),
    "packages": A("food", "food-grilled-seafood-platter-styled-01.jpg"),
    "group": A("venue", "venue-sunset-dinner-tables-golden-sky.jpg"),
    "agent": A("venue", "venue-sunset-long-table-aisle-portrait.jpg"),
    "reserve": A("romantic", "romantic-table-neon-heart-candle-night.jpg"),
    "faq": A("venue", "venue-sunset-pink-sky-flag-beach.jpg"),
    "about": A("venue", "venue-sunset-dinner-tables-golden-sky.jpg"),
    "map": A("venue", "venue-sunset-pink-sky-flag-beach.jpg"),
    "gallery": A("food", "food-set-spread-satay-fish-red-cloth-02.jpg"),
    "reviews": A("food", "food-grilled-seafood-platter-crab-prawn-03.jpg"),
    "contact": A("venue", "venue-sunset-long-table-aisle-portrait.jpg"),
    "romantic": A("romantic", "romantic-table-neon-heart-candle-night.jpg"),
    "events": A("venue", "venue-sunset-dinner-tables-golden-sky.jpg"),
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

def logo_circle(size):
    lg = Image.open(LOGO).convert("RGB").resize((size, size), Image.LANCZOS)
    m = Image.new("L", (size, size), 0); ImageDraw.Draw(m).ellipse((0, 0, size - 1, size - 1), fill=255)
    out = Image.new("RGBA", (size, size)); out.paste(lg, (0, 0), m); return out

def make(path_photo, title, sub, w, h, big, pad, logo_px, cta=None, focus=0.5):
    im = cover(Image.open(path_photo).convert("RGB"), w, h, focus)
    black = Image.new("RGB", (w, h), (0, 0, 0))
    im = Image.composite(black, im, gradient(w, h, 10, 215, int(h * 0.30)))
    d = ImageDraw.Draw(im)
    lg = logo_circle(logo_px); im.paste(lg, (pad, pad), lg)
    d.text((pad + logo_px + 18, pad + logo_px // 2), "New Dewata Cafe", font=font(600, round(logo_px * 0.46)), fill="white", anchor="lm")
    ft, fs = font(700, big), font(400, round(big * 0.36))
    lines = wrap(d, title, ft, w - pad * 2)
    bh = round(big * 0.38) * 2 + 8
    sub_h = round(big * 0.36) + 30
    y = h - pad - (bh + round(big * 0.5) if cta else 0) - sub_h - len(lines) * round(big * 1.06)
    for ln in lines:
        d.text((pad, y), ln, font=ft, fill="white"); y += round(big * 1.06)
    d.text((pad, y + 26), sub, font=fs, fill=(228, 228, 228))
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
        im = make(PHOTOS[page], title, sub, 1200, 630, 70, 60, 56)
        out = os.path.join(ROOT, "public", "og", f"{loc}-{page}.jpg")
        im.save(out, "JPEG", quality=84, optimize=True, progressive=True)
        print(out, os.path.getsize(out) // 1024, "KB")
CTA = {"id": "WhatsApp 0819-9911-7551", "en": "WhatsApp +62 819 9911 7551"}
for loc in ("id", "en"):
    for page in ("home", "packages", "group", "romantic", "events"):
        title, sub = TEXT[loc][page]
        story = make(PHOTOS[page], title, sub, 1080, 1920, 100, 90, 76, cta=CTA[loc], focus=0.5)
        story.save(os.path.join(ROOT, "share-kit", f"instagram-story-{page}-{loc}.jpg"), "JPEG", quality=88, optimize=True)
        post = make(PHOTOS[page], title, sub, 1080, 1350, 96, 72, 76, cta=CTA[loc])
        post.save(os.path.join(ROOT, "share-kit", f"instagram-post-{page}-{loc}.jpg"), "JPEG", quality=88, optimize=True)
lg = Image.open(LOGO).convert("RGB").resize((180, 180), Image.LANCZOS)
lg.save(os.path.join(ROOT, "public", "apple-touch-icon.png"), "PNG")
print("done")
