"""Classify harvested autocomplete suggestions. Usage: python scripts/classify-keywords.py
Reads docs/seo-research/raw/autocomplete-*.tsv, writes docs/seo-research/keywords-classified-<lang>.csv
Columns: suggestion, lang, intent, relevance, note. Rules are heuristics: review before use."""
import csv, glob, re, os
OTHER_PLACES = r"palembang|jambi|solo|ancol|surabaya|jakarta|bandung|medan|makassar|balikpapan|pekanbaru|bogor|tangerang|bekasi|depok|semarang|jogja|yogya|malang|batam|lombok|bintaro|serpong|denpasar sanur|kulon progo|sarinah|veteran"
OFFTOPIC = r"laporan|contoh|makalah|cerpen|karya tulis|daftar pustaka|pendahuluan|kesimpulan|latar belakang|banner|alasan|cerita|resep|recipe|jual|supplier|franchise|lowongan|loker|gaji|kuliah|sekolah|smp|sma|pdf|bahasa inggris|hotel|villa|resort|spa\b|cruise|club\b|beach club|glamping|elephant|g20"
INTENT = [
 ("transactional-group", r"rombongan|grup\b|group|gala|welcome dinner|gathering|corporate|company|wedding|pernikahan|ulang tahun|birthday|bus|tour group|agent"),
 ("price", r"harga|biaya|price|cost|berapa|how much|paket|package|menu|promo|diskon"),
 ("occasion-romantic", r"romantis|romantic|candle|couple|honeymoon"),
 ("local-near-me", r"terdekat|near|dekat|nearby|buka|tutup|open|hours|jam|alamat|address|lokasi|location|map|rute|direction"),
 ("experience", r"sunset|tari|dance|show|view|pemandangan|foto|photo|pinggir pantai|on the beach|beach"),
 ("evaluative", r"enak|murah|terbaik|best|rekomendasi|review|ulasan|rating|worth|cheap|tourist trap|reddit|tripadvisor|recommend"),
 ("brand-competitor", r"dewata|jbs|bawang merah|legong|radja|cuisine|hatiku|bela|ganesha|menega|made bagus|kampoeng|lia cafe|bumbu bali|jimbaran bay seafood|furama|bendesa|teba|aroma|bali hai|brother|tepi pantai|nelayan|nusa|mama|warung"),
 ("food-type", r"ikan bakar|lobster|kepiting|crab|udang|prawn|cumi|squid|kerang|fish|grill|bakar"),
 ("dietary", r"halal|vegetarian|vegan|alkohol|alcohol|babi|pork"),
]
def classify(s):
    if re.search(OFFTOPIC, s): return "off-topic", "exclude"
    if re.search(OTHER_PLACES, s): return "other-location", "exclude"
    for name, pat in INTENT:
        if re.search(pat, s): return name, "candidate"
    return "navigational-generic", "low"
for f in sorted(glob.glob("docs/seo-research/raw/autocomplete-*.tsv")):
    lang = re.search(r"autocomplete-(\w+)-", f).group(1)
    sug = sorted({r["suggestion"] for r in csv.DictReader(open(f, encoding="utf-8"), delimiter="\t")})
    out = f"docs/seo-research/keywords-classified-{lang}.csv"
    n = {}
    with open(out, "w", encoding="utf-8", newline="") as o:
        w = csv.writer(o); w.writerow(["suggestion","lang","intent","relevance"])
        for s in sug:
            i, r = classify(s); n[r] = n.get(r, 0) + 1; w.writerow([s, lang, i, r])
    print(out, len(sug), n)
