import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.routers.articles import router
from app.scrapers.manager import scrape_all
from app.scrapers.scheduler import start_scheduler, stop_scheduler

logging.basicConfig(level=logging.INFO, format="%(levelname)s │ %(name)s │ %(message)s")
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    # ── Startup ──────────────────────────────────────────────────────────────
    Base.metadata.create_all(bind=engine)
    logger.info("✅ Tabele DB create")

    # Prima rulare de scraping la pornire — umplem DB-ul cu știri imediat
    logger.info("🔍 Pornesc primul scraping...")
    await scrape_all()

    # Pornește scheduler-ul pentru refresh automat
    start_scheduler()

    yield

    # ── Shutdown ─────────────────────────────────────────────────────────────
    stop_scheduler()


app = FastAPI(
    title="EuroFeed API",
    description="Agregator de știri economice și fonduri europene din România",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5174", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)


@app.get("/health", tags=["Health"])
def health():
    return {"status": "ok"}
