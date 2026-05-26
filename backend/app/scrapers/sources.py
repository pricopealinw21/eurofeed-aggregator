"""
sources.py — Lista tuturor surselor de știri pe care le monitorizăm.

Adaugă orice sursă nouă aici — restul aplicației se adaptează automat.
type = "rss"  → feed RSS/Atom standard (feedparser)
type = "html" → scraping HTML (BeautifulSoup) pentru site-uri fără RSS
"""

SOURCES = [
    # ── RSS feeds ───────────────────────────────────────────────────────────────
    {
        "name": "StartupCafe",
        "url": "https://www.startupcafe.ro/rss",
        "default_category": "startup",
        "type": "rss",
    },
    {
        "name": "Economedia",
        "url": "https://economedia.ro/feed",
        "default_category": "economic",
        "type": "rss",
    },
    {
        "name": "HotNews Economie",
        "url": "https://economie.hotnews.ro/rss",
        "default_category": "economic",
        "type": "rss",
    },
    {
        "name": "Ziarul Financiar",
        "url": "https://www.zf.ro/rss/",
        "default_category": "economic",
        "type": "rss",
    },
    {
        "name": "BNR",
        "url": "https://www.bnr.ro/rss.aspx?lang=RO",
        "default_category": "economic",
        "type": "rss",
    },
    {
        "name": "Profit.ro",
        "url": "https://www.profit.ro/rss",
        "default_category": "economic",
        "type": "rss",
    },
    {
        "name": "G4Media",
        "url": "https://www.g4media.ro/feed",
        "default_category": "economic",
        "type": "rss",
    },
    # ── HTML scrapers (site-uri fără RSS) ───────────────────────────────────────
    {
        "name": "AFIR",
        "url": "https://afir.info/stiri/",
        "default_category": "agricultura",
        "type": "html",
        "article_selector": "a[href*='/stiri/'][href$='.html'], .jeg_post_title a, h2 a, h3 a, .post-title a, article h2 a, article h3 a",
        "summary_selector": "p",
    },
    {
        "name": "APIA",
        "url": "https://www.apia.org.ro/ro/comunicate-de-presa",
        "default_category": "agricultura",
        "type": "html",
        "article_selector": "table a, .view-content a, h3 a",
        "summary_selector": "p",
    },
    {
        "name": "MIPE",
        "url": "https://mipe.gov.ro/noutati/",
        "default_category": "fonduri-ue",
        "type": "html",
        "article_selector": "h2 a, h3 a, .article-title a",
        "summary_selector": "p",
    },
]

# Cuvinte cheie pentru detectarea automată a categoriei din titlu + rezumat
CATEGORY_KEYWORDS: dict[str, list[str]] = {
    "alert": [
        "ghid solicitantului", "apel de proiecte", "sesiune deschisă",
        "termen limită", "lansare oficială", "depunere proiecte", "urgent",
    ],
    "pnrr": [
        "pnrr", "planul național de redresare", "tranziție justă",
        "reziliență", "jaloane", "reforme pnrr",
    ],
    "fonduri-ue": [
        "fonduri europene", "fonduri ue", "fedr", "fse", "regio",
        "programe operaționale", "mipe", "horizon europe", "interreg",
        "comisia europeană", "nerambursabil", "cofinanțare",
    ],
    "agricultura": [
        "apia", "afir", "fermier", "agricultură", "rural", "feadr",
        "subvenție", "zootehnic", "irigații", "exploatație agricolă",
        "campanie apia", "plăți directe",
    ],
    "startup": [
        "startup", "start-up nation", "antreprenor", "imm",
        "incubator", "accelerator", "finanțare privată", "venture",
        "serie a", "serie b", "how to web",
    ],
    "economic": [
        "bnr", "ins", "pib", "inflație", "dobândă", "fiscal",
        "buget", "economie", "bvb", "curs valutar", "deficit",
    ],
}


def detect_category(text: str, default: str) -> str:
    """
    Detectează categoria unui articol pe baza cuvintelor cheie din titlu/rezumat.
    Returnează default-ul dacă nu găsește nicio potrivire.
    """
    text_lower = text.lower()
    for category, keywords in CATEGORY_KEYWORDS.items():
        if any(kw in text_lower for kw in keywords):
            return category
    return default


def estimate_read_time(text: str) -> str:
    """Estimează timpul de citire la ~200 cuvinte/minut."""
    words = len(text.split())
    minutes = max(1, round(words / 200))
    return f"{minutes} min"
