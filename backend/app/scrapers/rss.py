"""
rss.py — Scraper pentru feed-uri RSS/Atom.

feedparser înțelege automat RSS 1.0, RSS 2.0 și Atom —
nu trebuie să știi formatul, el se ocupă de parsing.
"""

import logging
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime

import httpx
import feedparser
from bs4 import BeautifulSoup

from app.database import SessionLocal
from app.models.article import Article
from app.scrapers.sources import detect_category, estimate_read_time

HEADERS = {
    "User-Agent": "Mozilla/5.0 (compatible; EuroFeedBot/1.0)",
    "Accept": "application/rss+xml, application/atom+xml, application/xml, text/xml, */*",
}

logger = logging.getLogger(__name__)


def _clean_html(html: str) -> str:
    """Elimină tag-urile HTML și returnează text curat."""
    return BeautifulSoup(html or "", "lxml").get_text(separator=" ").strip()


def _parse_date(entry) -> datetime | None:
    """Parsează data din diferite formate RSS."""
    for field in ("published", "updated", "created"):
        val = entry.get(field)
        if val:
            try:
                return parsedate_to_datetime(val).astimezone(timezone.utc)
            except Exception:
                pass
    return None


def _extract_image(entry) -> str | None:
    """Încearcă să extragă o imagine din entry-ul RSS."""
    # media:content sau media:thumbnail
    media = entry.get("media_content") or entry.get("media_thumbnail")
    if media and isinstance(media, list) and media[0].get("url"):
        return media[0]["url"]

    # enclosure (podcast / media RSS)
    for enc in entry.get("enclosures", []):
        if enc.get("type", "").startswith("image/"):
            return enc.get("href") or enc.get("url")

    # Prima imagine din summary HTML
    soup = BeautifulSoup(entry.get("summary", ""), "lxml")
    img = soup.find("img")
    if img and img.get("src"):
        return img["src"]

    return None


def _fetch_feed(url: str) -> feedparser.FeedParserDict:
    """Fetch RSS with httpx (handles SSL errors), then parse with feedparser."""
    try:
        resp = httpx.get(url, headers=HEADERS, timeout=15, follow_redirects=True, verify=False)
        resp.raise_for_status()
        return feedparser.parse(resp.content)
    except Exception:
        return feedparser.parse(url)


def scrape_rss_source(source: dict) -> int:
    """
    Preia articolele dintr-un feed RSS și le salvează în baza de date.
    Returnează numărul de articole noi salvate.
    """
    try:
        feed = _fetch_feed(source["url"])
    except Exception as e:
        logger.error(f"[{source['name']}] Eroare la parsarea RSS: {e}")
        return 0

    if not feed.entries:
        logger.warning(f"[{source['name']}] Feed fără articole sau inaccesibil")
        return 0

    db = SessionLocal()
    saved = 0
    try:
        for entry in feed.entries[:30]:
            url = entry.get("link")
            if not url:
                continue

            if db.query(Article).filter(Article.url == url).first():
                continue

            title = _clean_html(entry.get("title", "Fără titlu"))
            raw_summary = entry.get("summary") or entry.get("description") or ""
            summary = _clean_html(raw_summary)[:600]

            full_text = title + " " + summary
            category = detect_category(full_text, source["default_category"])
            is_alert = category == "alert" or any(
                kw in full_text.lower()
                for kw in ["ghid solicitantului", "apel de proiecte", "sesiune deschisă"]
            )

            article = Article(
                title=title,
                summary=summary or None,
                url=url,
                source=source["name"],
                category=category,
                image_url=_extract_image(entry),
                is_alert=is_alert,
                read_time=estimate_read_time(summary),
                published_at=_parse_date(entry),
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
