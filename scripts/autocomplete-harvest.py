"""Harvest Google Autocomplete suggestions (public endpoint, no key). Usage:
  python scripts/autocomplete-harvest.py id|en
Writes docs/seo-research/raw/autocomplete-<lang>-<date>.tsv with columns: seed, expansion, suggestion.
Expansions: the seed alone, seed + a..z, seed + question words. Polite: ~8 requests per second. Re-run monthly."""
import sys, json, time, datetime, urllib.parse, urllib.request, os
lang = sys.argv[1]
HL, GL = ("id", "id") if lang == "id" else ("en", "us")
SEEDS = {
 "id": ["seafood jimbaran","makan malam jimbaran","dinner jimbaran","restoran jimbaran","cafe jimbaran","paket seafood jimbaran","paket makan jimbaran","paket dinner jimbaran","harga seafood jimbaran","harga makan malam jimbaran","pantai jimbaran","seafood kedonganan","pantai kedonganan","makan malam rombongan bali","makan malam rombongan jimbaran","tempat makan rombongan bali","restoran rombongan bali","makan malam bali","dinner romantis jimbaran","dinner romantis bali","dewata cafe","new dewata cafe","makan di jimbaran","seafood bali","sunset jimbaran","tempat makan jimbaran","makan seafood pinggir pantai bali","gala dinner bali","gala dinner jimbaran","welcome dinner bali","study tour bali","study tour bali makan malam","wisata jimbaran","tari bali makan malam","dinner bali sunset","candle light dinner jimbaran","ulang tahun jimbaran dinner","paket makan malam bali","tempat makan bus pariwisata bali","menu seafood jimbaran","jimbaran bay seafood","jimbaran seafood murah","kedonganan seafood murah","makan malam gathering kantor bali","family gathering bali makan malam","dinner pantai bali","restoran seafood bali rombongan","paket seafood rombongan"],
 "en": ["jimbaran seafood","jimbaran dinner","jimbaran seafood dinner","jimbaran beach restaurant","jimbaran bay seafood","jimbaran seafood price","jimbaran seafood menu","jimbaran seafood package","jimbaran seafood group","bali sunset dinner","bali beach dinner","bali group dinner","bali seafood dinner","romantic dinner bali beach","romantic dinner jimbaran","kedonganan seafood","kedonganan beach restaurant","new dewata cafe","dewata cafe jimbaran","best seafood jimbaran","best restaurant jimbaran","jimbaran sunset","jimbaran beach dinner","jimbaran bay restaurant","jimbaran seafood tour","jimbaran dinner tour","bali dinner with balinese dance","balinese dance dinner","bali gala dinner","bali welcome dinner","bali corporate dinner","bali tour group restaurant","bali family dinner","birthday dinner bali beach","jimbaran seafood reddit","jimbaran seafood tripadvisor","is jimbaran seafood worth it","jimbaran seafood tourist trap","jimbaran seafood cheap","jimbaran seafood near airport","where to eat in jimbaran","what to eat in jimbaran","jimbaran restaurant reservation","jimbaran seafood halal","jimbaran seafood vegetarian","jimbaran seafood open hours"],
}
QW = {"id": ["apa","berapa","bagaimana","dimana","apakah","jam berapa","untuk","dengan","dekat","murah","enak","terbaik","buka"], "en": ["what","how","where","is","are","does","can","with","near","cheap","best","open","for"]}
out = os.path.join("docs","seo-research","raw",f"autocomplete-{lang}-{datetime.date.today()}.tsv")
seen=set(); rows=0
with open(out,"w",encoding="utf-8") as f:
    f.write("seed\texpansion\tsuggestion\n")
    for seed in SEEDS[lang]:
        exps = [""] + [chr(c) for c in range(97,123)] + QW[lang]
        for e in exps:
            q = seed + (" "+e if e else "")
            url = "https://suggestqueries.google.com/complete/search?client=firefox&hl=%s&gl=%s&q=%s" % (HL,GL,urllib.parse.quote(q))
            try:
                with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent":"Mozilla/5.0"}), timeout=10) as r:
                    data = json.loads(r.read().decode("utf-8","replace"))
                for s in data[1]:
                    if (seed,s) in seen: continue
                    seen.add((seed,s)); f.write(f"{seed}\t{e}\t{s}\n"); rows+=1
            except Exception as ex:
                print("ERR", q, ex)
            time.sleep(0.12)
        print(seed, rows, flush=True)
print("TOTAL rows", rows, "unique suggestions", len({s for _,s in seen}))
