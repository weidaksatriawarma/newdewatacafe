"""Language coverage check for the built site (run `npm run build` first, then: python scripts/check-i18n.py).

1. Every page exists in all 8 languages in dist/.
2. For the six added languages (zh ru ko fr ja hi), counts common English words per page. A normal page shows a small
   floor (about 3 to 26: language hint, verbatim review originals, video titles, menu item names). A page far above the
   floor shows text that has no translation yet and falls back to English (today: /agent and /guide).
3. Lists Indonesian text on non-Indonesian pages (only verbatim review originals are expected).
Docs: docs/I18N_COVERAGE.md. Keep SLUGS in step with src/pages.
"""
import html
import re
import sys
from pathlib import Path

DIST = Path(__file__).resolve().parent.parent / "dist"
SLUGS = ["", "about", "agent", "contact", "events", "facts", "faq", "gallery", "group", "guide", "links", "map", "menu", "packages", "plan", "privacy", "reserve", "reviews", "romantic", "surabaya"]
LOCALES = ["", "en", "zh", "ru", "ko", "fr", "ja", "hi"]  # "" = Indonesian at the root
ADDED = ["zh", "ru", "ko", "fr", "ja", "hi"]
EN = set("the and for with your you our are is to of on at we send book before after from this that will can have has not all up more less per day days guests guest group open daily ask see view into only its it be by or as an any what when how who which if so then than they them their us about please".split())
ID = set("yang dan untuk dengan kami anda tamu kirim pesan lewat paket harga sebelum setiap buka bisa ada tidak atau dari ke di ini itu".split())
FLOOR = 40  # English words per page above which a page counts as untranslated
VERBATIM = {"reviews"}  # shows guest reviews in their original English or Indonesian next to the translation, on purpose


def page(loc: str, slug: str) -> Path:
    return DIST / loc / slug / "index.html" if slug else DIST / loc / "index.html"


def lines(path: Path) -> list[str]:
    s = path.read_text(encoding="utf-8")
    s = re.sub(r"<(script|style|svg)[\s\S]*?</\1>", "", s)
    s = re.sub(r"<[^>]+>", "\n", s)
    return [x.strip() for x in html.unescape(s).split("\n") if x.strip()]


def main() -> int:
    bad = 0
    print("== 1. Missing pages ==")
    for slug in SLUGS:
        for loc in LOCALES:
            if not page(loc, slug).exists():
                print(f"  MISSING /{loc}/{slug}")
                bad += 1
    print("== 2. Untranslated pages (English words above the floor) ==")
    for slug in [x for x in SLUGS if x not in VERBATIM]:
        for loc in ADDED:
            n = sum(w.lower() in EN for x in lines(page(loc, slug)) for w in re.findall(r"[A-Za-z']+", x))
            if n > FLOOR:
                print(f"  /{loc}/{slug}: {n} English words")
                bad += 1
    print("== 3. Indonesian text on other languages (verbatim review originals are expected) ==")
    for slug in [x for x in SLUGS if x not in VERBATIM]:
        for loc in LOCALES[1:]:
            hits = [x for x in lines(page(loc, slug)) if sum(w in ID for w in re.findall(r"[a-z]+", x.lower())) >= 3 and "Tempat makan malam" not in x]
            if hits:
                print(f"  /{loc}/{slug}: {hits[0][:90]}")
                bad += 1
    print(f"\n{bad} finding(s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
