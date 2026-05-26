import uuid
from datetime import datetime
from pydantic import BaseModel


class ArticleResponse(BaseModel):
    id: uuid.UUID
    title: str
    summary: str | None
    url: str
    source: str
    category: str
    image_url: str | None
    is_alert: bool
    read_time: str | None
    published_at: datetime | None
    fetched_at: datetime

    model_config = {"from_attributes": True}


class ArticleListResponse(BaseModel):
    total: int
    articles: list[ArticleResponse]


class ScrapeStatusResponse(BaseModel):
    message: str
    articles_saved: int
