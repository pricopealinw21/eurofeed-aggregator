"""
scheduler.py — Rulează scraping-ul automat la fiecare N minute.

APScheduler pornește un job în background care apelează scrape_all()
fără să blocheze serverul FastAPI.
"""

import asyncio
import logging

from apscheduler.schedulers.background import BackgroundScheduler

from app.database import settings
from app.scrapers.manager import scrape_all

logger = logging.getLogger(__name__)
scheduler = BackgroundScheduler()


def _job():
    """Job sincron care rulează coroutina async de scraping."""
    logger.info("⏰ Scheduler: pornesc scraping automat...")
    asyncio.run(scrape_all())


def start_scheduler():
    """Pornește scheduler-ul — apelat o dată la startup-ul aplicației."""
    interval = settings.SCRAPE_INTERVAL_MINUTES
    scheduler.add_job(_job, "interval", minutes=interval, id="scrape_all", replace_existing=True)
    scheduler.start()
    logger.info(f"✅ Scheduler pornit — scraping la fiecare {interval} minute")


def stop_scheduler():
    """Oprește scheduler-ul — apelat la shutdown."""
    if scheduler.running:
        scheduler.shutdown()
        logger.info("Scheduler oprit.")
