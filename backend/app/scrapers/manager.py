"""
manager.py — Coordonează toți scraperii și rulează scraping-ul în paralel.
"""

import asyncio
import logging

from app.scrapers.sources import SOURCES
from app.scrapers.rss import scrape_rss_source
from app.scrapers.html_scraper import scrape_html_source

logger = logging.getLogger(__name__)


async def scrape_all() -> int:
    """
    Rulează toți scraperii și returnează numărul total de articole noi.
    Fiecare scraper își creează propria sesiune DB pentru thread-safety.
    """
    total_saved = 0

    tasks = []
    for source in SOURCES:
        if source["type"] == "rss":
            tasks.append(_run_rss(source))
        else:
            tasks.append(scrape_html_source(source))

    results = await asyncio.gather(*tasks, return_exceptions=True)

    for source, result in zip(SOURCES, results):
        if isinstance(result, Exception):
            logger.error(f"[{source['name']}] Excepție: {result}")
        else:
            total_saved += result or 0

    logger.info(f"Scraping complet — {total_saved} articole noi total")
    return total_saved


async def _run_rss(source: dict) -> int:
    """Wrapper async pentru scraperul RSS sincron."""
    loop = asyncio.get_event_loop()
    return await loop.run_in_executor(None, scrape_rss_source, source)
