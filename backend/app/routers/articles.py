from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import desc, func

from app.database import get_db
from app.models.article import Article
from app.schemas.article import ArticleListResponse, ScrapeStatusResponse
from app.scrapers.manager import scrape_all

router = APIRouter(prefix="/api", tags=["Articles"])


@router.get("/articles", response_model=ArticleListResponse)
def get_articles(
    category: str | None = Query(None, description="Filtrare după categorie"),
    search:   str | None = Query(None, description="Căutare în titlu și rezumat"),
    limit:    int        = Query(50, le=200),
    offset:   int        = Query(0),
    db: Session = Depends(get_db),
):
    """Returnează articolele, opțional filtrate după categorie și/sau cuvânt cheie."""
    q = db.query(Article)

    if category and category != "all":
        q = q.filter(Article.category == category)

    if search and search.strip():
        term = f"%{search.strip().lower()}%"
        q = q.filter(
            Article.title.ilike(term) | Article.summary.ilike(term) | Article.source.ilike(term)
        )

    total = q.count()
    articles = q.order_by(desc(Article.published_at), desc(Article.fetched_at)).offset(offset).limit(limit).all()

    return ArticleListResponse(total=total, articles=articles)


@router.get("/articles/alerts", response_model=ArticleListResponse)
def get_alerts(limit: int = Query(10), db: Session = Depends(get_db)):
    """Returnează doar articolele marcate ca alertă."""
    articles = db.query(Article).filter(Article.is_alert == True).order_by(desc(Article.published_at)).limit(limit).all()
    return ArticleListResponse(total=len(articles), articles=articles)


@router.get("/stats")
def get_stats(db: Session = Depends(get_db)):
    """Statistici pentru dashboard — număr articole per categorie."""
    rows = db.query(Article.category, func.count(Article.id)).group_by(Article.category).all()
    total = db.query(func.count(Article.id)).scalar()
    return {
        "total": total,
        "by_category": {cat: count for cat, count in rows},
    }


@router.post("/scrape", response_model=ScrapeStatusResponse)
async def trigger_scrape(db: Session = Depends(get_db)):
    """Declanșează manual un scraping complet — util pentru primul start."""
    saved = await scrape_all()
    return ScrapeStatusResponse(message="Scraping finalizat", articles_saved=saved)
