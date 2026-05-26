import uuid
from datetime import datetime, timezone
from sqlalchemy import Boolean, DateTime, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base


class Article(Base):
    __tablename__ = "articles"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)

    title:        Mapped[str]        = mapped_column(String(600), nullable=False)
    summary:      Mapped[str | None] = mapped_column(Text, nullable=True)
    url:          Mapped[str]        = mapped_column(String(1000), nullable=False, unique=True, index=True)
    source:       Mapped[str]        = mapped_column(String(100), nullable=False, index=True)
    category:     Mapped[str]        = mapped_column(String(50), nullable=False, index=True)
    image_url:    Mapped[str | None] = mapped_column(String(1000), nullable=True)
    is_alert:     Mapped[bool]       = mapped_column(Boolean, default=False)
    read_time:    Mapped[str | None] = mapped_column(String(20), nullable=True)

    # When the article was originally published on the source site
    published_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True, index=True)

    # When we fetched it into our DB
    fetched_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )
