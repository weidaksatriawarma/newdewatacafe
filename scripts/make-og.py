"""Generates share images from the project photos. Run: python scripts/make-og.py
Outputs: public/og/{locale}-{page}.jpg (1200x630, link previews for WhatsApp/Instagram DM/Facebook/X),
         public/apple-touch-icon.png, share-kit/*.jpg (Instagram story 1080x1920 and post 1080x1350).
Only no-face photos from src/assets (see docs/reference/image-inventory.md). Black/white text over photography.
Pass language codes to limit the run, e.g. python scripts/make-og.py zh ru ko (zh/ru/ko/ja use Windows system fonts).
Text below mirrors src/data/i18n.ts: update both when copy changes. Needs: pip install pillow fonttools brotli."""
import io, os, re, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = lambda *p: os.path.join(ROOT, "src", "assets", *p)
FONT_SRC = os.path.join(ROOT, "node_modules", "@fontsource-variable", "inter", "files", "inter-latin-wght-normal.woff2")
LOGO = A("brand", "logo-mark-dark.png")        # transparent, white hut: for dark photo backgrounds
LOGO_LIGHT = A("brand", "logo-mark.png")       # for the white app icon

# Inter's latin file has no Chinese, Korean or Cyrillic glyphs: these languages use Windows fonts (bold, regular).
SYSTEM_FONTS = {"zh": ("msyhbd.ttc", "msyh.ttc"), "ko": ("malgunbd.ttf", "malgun.ttf"), "ru": ("segoeuib.ttf", "segoeui.ttf"), "ja": ("YuGothB.ttc", "YuGothM.ttc")}

def font(weight, size, loc=None):
    if loc in SYSTEM_FONTS:
        return ImageFont.truetype(os.path.join(os.environ.get("WINDIR", "C:/Windows"), "Fonts", SYSTEM_FONTS[loc][0 if weight >= 600 else 1]), size)
    f = TTFont(FONT_SRC); f.flavor = None
    inst = instancer.instantiateVariableFont(f, {"wght": weight})
    buf = io.BytesIO(); inst.save(buf); buf.seek(0)
    return ImageFont.truetype(buf, size)

# Sharpest available photos, no close-up faces. (photo, vertical focus 0..1)
# Clean originals: share images carry their own logo, the watermarked copies would show it twice.
H = lambda n: os.path.join(ROOT, "photo-originals", "hero", f"hero-{n}.jpg")
V = lambda n: os.path.join(ROOT, "photo-originals", "venue", f"venue-{n}.jpg")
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
 "zh": {
  "home": ("日落就在您的餐桌前。", "金巴兰海滩烤海鲜，脚踩细沙，欣赏巴厘舞。"),
  "packages": ("金巴兰海鲜套餐。", "所有价格以印尼盾计。"),
  "group": ("海滩团体晚餐。", "日落、长桌、巴厘舞。"),
  "agent": ("旅行社与导游。", "发来行程，我们通过 WhatsApp 回复。"),
  "reserve": ("预订日落餐位。", "日期、人数、套餐，直接发送到 WhatsApp。"),
  "faq": ("常见问题。", "营业时间、订位、价格、付款方式。"),
  "about": ("脚踩细沙，面朝大海。", "巴厘岛金巴兰海湾 Kedonganan 海滩。"),
  "map": ("巴厘岛金巴兰海湾。", "每天 10:00–23:00 营业。"),
  "gallery": ("我们的夜晚。", "来自海滩和餐桌的实拍照片。"),
  "reviews": ("客人评价。", "原文引用，并注明来源。"),
  "contact": ("联系我们。", "WhatsApp +62 819 9911 7551"),
  "romantic": ("海滩烛光晚餐。", "烛光、大海与日落。"),
  "events": ("海滩活动。", "生日、欢迎宴、晚宴、团建。"),
 },
 "ru": {
  "home": ("Закат прямо у вашего стола.", "Морепродукты на гриле, ноги в песке, балийские танцы."),
  "packages": ("Сеты из морепродуктов.", "Джимбаран, цены в рупиях."),
  "group": ("Ужин для группы на пляже.", "Закат, длинные столы, балийские танцы."),
  "agent": ("Агентам и гидам.", "Пришлите расписание, ответим в WhatsApp."),
  "reserve": ("Столик на закат.", "Дата, гости, сет. Сразу в WhatsApp."),
  "faq": ("Частые вопросы.", "Часы работы, бронь, цены, оплата."),
  "about": ("Ноги в песке. Море у стола.", "Пляж Кедонганан, залив Джимбаран."),
  "map": ("Джимбаран, Бали.", "Ежедневно 10:00–23:00."),
  "gallery": ("Наши вечера.", "Настоящие фото пляжа и столов."),
  "reviews": ("Отзывы гостей.", "Настоящие цитаты с источниками."),
  "contact": ("Свяжитесь с нами.", "WhatsApp +62 819 9911 7551"),
  "romantic": ("Ужин при свечах на пляже.", "Свечи, море и закат у стола."),
  "events": ("Мероприятия на пляже.", "День рождения, приём, гала, встречи."),
 },
 "ko": {
  "home": ("테이블 앞으로 펼쳐지는 석양.", "짐바란 해변의 씨푸드 구이, 모래 위의 식사, 발리 전통 춤."),
  "packages": ("짐바란 씨푸드 세트.", "모든 가격은 루피아입니다."),
  "group": ("해변 단체 디너.", "석양, 긴 테이블, 발리 전통 춤."),
  "agent": ("여행사와 가이드.", "일정을 보내 주시면 WhatsApp으로 답합니다."),
  "reserve": ("선셋 테이블 예약.", "날짜, 인원, 세트를 WhatsApp으로."),
  "faq": ("자주 묻는 질문.", "영업시간, 예약, 가격, 결제."),
  "about": ("발밑은 모래, 눈앞은 바다.", "발리 짐바란 베이 케동아난 해변."),
  "map": ("발리 짐바란.", "매일 10:00–23:00 영업."),
  "gallery": ("우리의 저녁.", "해변과 테이블의 실제 사진."),
  "reviews": ("손님 후기.", "출처가 있는 실제 인용문."),
  "contact": ("문의하기.", "WhatsApp +62 819 9911 7551"),
  "romantic": ("해변 캔들라이트 디너.", "촛불, 바다, 그리고 석양."),
  "events": ("해변 행사.", "생일, 환영 만찬, 갈라, 모임."),
 },
 "fr": {
  "home": ("Le coucher de soleil à votre table.", "Grillades de Jimbaran, pieds dans le sable, danse balinaise."),
  "packages": ("Choisissez votre soirée.", "Formules de fruits de mer à Jimbaran, prix en roupies."),
  "group": ("Dîner de groupe sur la plage.", "Coucher de soleil, grandes tablées, danse balinaise."),
  "agent": ("Agences et guides.", "Envoyez votre programme, réponse sur WhatsApp."),
  "reserve": ("Réservez votre table.", "Date, personnes, formule. Envoyé sur WhatsApp."),
  "faq": ("Bon à savoir.", "Horaires, réservation, prix, paiement."),
  "about": ("Les pieds dans le sable.", "Plage de Kedonganan, baie de Jimbaran."),
  "map": ("Jimbaran, Bali.", "Ouvert tous les jours 10:00–23:00."),
  "gallery": ("Nos soirées.", "De vraies photos de notre plage et de nos tables."),
  "reviews": ("Ce que disent nos clients.", "De vraies citations, avec leurs sources."),
  "contact": ("Nous contacter.", "WhatsApp +62 819 9911 7551"),
  "romantic": ("Dîner aux chandelles sur la plage.", "Bougies, mer et coucher de soleil."),
  "events": ("Événements sur la plage.", "Anniversaires, bienvenue, galas, sorties."),
 },
 "ja": {
  "home": ("テーブルの目の前に夕日。", "ジンバランの炭火焼きシーフード、砂浜の席、バリ舞踊。"),
  "packages": ("ジンバラン シーフードのセット。", "料金はルピア表示です。"),
  "group": ("ビーチで団体ディナー。", "夕日、長テーブル、バリ舞踊。"),
  "agent": ("旅行会社・ガイド様へ。", "日程を送ればWhatsAppで返信します。"),
  "reserve": ("サンセット席のご予約。", "日付、人数、セットをWhatsAppへ。"),
  "faq": ("よくある質問。", "営業時間、予約、料金、支払い。"),
  "about": ("足元は砂浜、目の前は海。", "ジンバラン湾クドンガナンビーチ。"),
  "map": ("バリ島ジンバラン。", "毎日10:00〜23:00営業。"),
  "gallery": ("当店の夜。", "ビーチとテーブルの実際の写真。"),
  "reviews": ("お客様の声。", "出典を明記した実際の引用。"),
  "contact": ("お問い合わせ。", "WhatsApp +62 819 9911 7551"),
  "romantic": ("ビーチのキャンドルディナー。", "キャンドル、海、そして夕日。"),
  "events": ("ビーチでのイベント。", "誕生日、歓迎会、ガラ、懇親会。"),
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
    # Chinese has no spaces: break between characters (Latin words stay whole)
    han = any("\u4e00" <= ch <= "\u9fff" or "぀" <= ch <= "ヿ" for ch in text)
    words = re.findall(r"[A-Za-z0-9+:.\-]+ ?|.", text) if han else text.split()
    glue = "" if han else " "
    lines, cur = [], ""
    for wd in words:
        t = (cur + glue + wd).strip()
        if draw.textlength(t, font=fnt) <= maxw: cur = t
        else: lines.append(cur); cur = wd
    lines.append(cur)
    # closing punctuation never starts a line
    for i in range(1, len(lines)):
        if lines[i] and lines[i][0] in "。，、：":
            lines[i - 1] += lines[i][0]; lines[i] = lines[i][1:]
    return [x for x in lines if x]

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

def make(path_photo, title, sub, w, h, big, pad, logo_px, cta=None, focus=0.5, loc=None):
    im = cover(Image.open(path_photo).convert("RGB"), w, h, focus)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.4, percent=60, threshold=2))
    im = Image.composite(Image.new("RGB", (w, h), (0, 0, 0)), im, shade(w, h))
    brand(im, pad, logo_px)
    d = ImageDraw.Draw(im)
    ft, fs = font(750, big, loc), font(450, round(big * 0.38), loc)
    lines = wrap(d, title, ft, w - pad * 2)
    # balance: narrow the measure while the line count stays the same, so no word sits alone
    maxw = w - pad * 2
    while len(lines) > 1 and maxw > w * 0.35 and len(wrap(d, title, ft, maxw - 20)) == len(lines):
        maxw -= 20; lines = wrap(d, title, ft, maxw)
    bh = round(big * 0.38) * 2 + 8
    subs = wrap(d, sub, fs, w - pad * 2)
    sub_h = len(subs) * round(big * 0.5) + 16
    y = h - pad - (bh + round(big * 0.5) if cta else 0) - sub_h - len(lines) * round(big * 1.04)
    for ln in lines:
        d.text((pad, y), ln, font=ft, fill="white"); y += round(big * 1.04)
    for i, ln in enumerate(subs):
        d.text((pad, y + 22 + i * round(big * 0.5)), ln, font=fs, fill=(244, 244, 244))
    if cta:
        fc = font(600, round(big * 0.38)); tw = d.textlength(cta, font=fc)
        bx = pad; by = h - pad - bh
        d.rounded_rectangle((bx, by, bx + tw + 70, by + bh), radius=bh // 2, fill="white")
        d.text((bx + 35, by + bh // 2), cta, font=fc, fill="black", anchor="lm")
    return im

os.makedirs(os.path.join(ROOT, "public", "og"), exist_ok=True)
os.makedirs(os.path.join(ROOT, "share-kit"), exist_ok=True)
ONLY = sys.argv[1:] or list(TEXT)
for loc in ONLY:
    for page, (title, sub) in TEXT[loc].items():
        im = make(PHOTOS[page][0], title, sub, 1200, 630, 72 if loc in SYSTEM_FONTS else 78, 60, 150, focus=PHOTOS[page][1], loc=loc)
        out = os.path.join(ROOT, "public", "og", f"{loc}-{page}.jpg")
        im.save(out, "JPEG", quality=90, subsampling=0, optimize=True, progressive=True)
        print(out, os.path.getsize(out) // 1024, "KB")
# Instagram share kit and app icon: Indonesian and English only, and only on a full run.
if sys.argv[1:]:
    sys.exit("done (share images only)")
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
