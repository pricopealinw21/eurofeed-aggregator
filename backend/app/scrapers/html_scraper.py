"""
html_scraper.py — Scraper HTML pentru site-uri fără RSS (AFIR, APIA, MIPE).

Folosim httpx pentru request-uri async și BeautifulSoup pentru parsing HTML.
Scraping-ul HTML e mai fragil decât RSS — dacă site-ul își schimbă structura,
selectoarele CSS pot să nu mai funcționeze.
"""

import logging
from datetime import datetime, timezone

import httpx
from bs4 import BeautifulSoup

from app.database import SessionLocal
from app.models.article import Article
from app.scrapers.sources import detect_category, estimate_read_time

logger = logging.getLogger(__name__)

HEADERS = {
    "User-Agent": "Mozilla/5.0 (compatible; EuroFeedBot/1.0; +https://eurofeed.ro)",
    "Accept-Language": "ro-RO,ro;q=0.9,en;q=0.8",
}


async def scrape_html_source(source: dict) -> int:
    """
    Preia articolele dintr-un site HTML și le salvează în DB.
    Returnează numărul de articole noi salvate.
    """
    try:
        async with httpx.AsyncClient(headers=HEADERS, timeout=15, follow_redirects=True, verify=False) as client:
            response = await client.get(source["url"])
            response.raise_for_status()
    except Exception as e:
        logger.error(f"[{source['name']}] Eroare HTTP: {e}")
        return 0

    soup = BeautifulSoup(response.text, "lxml")
    selector = source.get("article_selector", "h2 a, h3 a")
    links = soup.select(selector)

    if not links:
        logger.warning(f"[{source['name']}] Niciun link găsit cu selectorul: {selector}")
        return 0

    db = SessionLocal()
    saved = 0
    base_url = source["url"].rstrip("/")

    try:
        for link in links[:20]:
            href = link.get("href", "").strip()
            if not href:
                continue

            if href.startswith("/"):
                href = base_url + href
            elif not href.startswith("http"):
                href = base_url + "/" + href

            if db.query(Article).filter(Article.url == href).first():
                continue

            title = link.get_text(strip=True)
            if not title or len(title) < 10:
                continue

            parent = link.find_parent(["article", "div", "li"])
            summary = ""
            if parent:
                summary_sel = source.get("summary_selector", "p")
                p = parent.select_one(summary_sel)
                if p:
                    summary = p.get_text(strip=True)[:500]

            category = detect_category(title + " " + summary, source["default_category"])

            article = Article(
                title=title,
                summary=summary or None,
                url=href,
                source=source["name"],
                category=category,
                is_alert="alert" == category,
                read_time=estimate_read_time(summary) if summary else "2 min",
                published_at=datetime.now(timezone.utc),
            )
            db.add(article)
            saved += 1

        if saved:
            db.commit()
            logger.info(f"[{source['name']}] Salvate {saved} articole noi")
    except Exception as e:
        db.rollback()
        logger.error(f"[{source['name']}] Eroare la salvare: {e}")
        saved = 0
    finally:
        db.close()

    return saved
