# EuroFeed — Romanian Economic News Aggregator

A full-stack news aggregator that collects and organizes Romanian economic news from multiple sources in real time. Built as a daily-use tool for staying up to date with business, agriculture, and EU funding news.

![EuroFeed Screenshot](https://placehold.co/1200x600/1e293b/38bdf8?text=EuroFeed+News+Aggregator)

## Features

- **Multi-source aggregation** — RSS feeds + HTML scraping from 8+ Romanian news sources
- **Auto-refresh** — APScheduler runs every 60 minutes to pull fresh articles
- **Smart categorization** — keyword-based auto-detection (Economic, Startup, Agriculture, EU Funds, PNRR, Alert)
- **Dark mode** — persistent preference via localStorage
- **Filter chips** — filter by category with live article counts
- **Hero section** — featured/alert articles shown prominently
- **Sidebar search** — filter by keyword in real time
- **Responsive** — works on mobile/tablet over local network
- **Fallback mode** — shows demo data when backend is offline

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, TailwindCSS, Lucide Icons |
| Backend | FastAPI, SQLAlchemy, Pydantic v2, APScheduler |
| Scraping | feedparser (RSS), httpx + BeautifulSoup (HTML) |
| Database | PostgreSQL 15 |
| Infra | Docker, Docker Compose |

## News Sources

| Source | Type | Category |
|--------|------|----------|
| StartupCafe | RSS | Startup |
| Economedia | RSS | Economic |
| HotNews Economie | RSS | Economic |
| Ziarul Financiar | RSS | Economic |
| Profit.ro | RSS | Economic |
| G4Media | RSS | Economic |
| APIA | HTML | Agriculture |
| AFIR | HTML | Agriculture |
| MIPE | HTML | EU Funds |

## Getting Started

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Node.js 18+](https://nodejs.org/)

### Run locally

```bash
# Clone the repo
git clone https://github.com/pricopealinw21/eurofeed-aggregator.git
cd eurofeed-aggregator

# Create environment file
cp .env.example .env

# Start backend (PostgreSQL + FastAPI)
docker compose up -d

# Install frontend dependencies
npm install

# Start frontend
npm run dev
```

Open [http://localhost:5174](http://localhost:5174).

### Environment variables

Create a `.env` file in the root:

```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=yourpassword
POSTGRES_DB=eurofeed
SCRAPE_INTERVAL_MINUTES=60
```

## Architecture

```
┌─────────────────────────────────────────┐
│              Frontend (Vite)             │
│  React + TailwindCSS  :5174             │
│  - HeroSection, NewsGrid, Sidebar        │
│  - Filter by category / search           │
└──────────────┬──────────────────────────┘
               │ /api/* (Vite proxy)
┌──────────────▼──────────────────────────┐
│           Backend (FastAPI) :8001        │
│  GET /api/articles  GET /api/stats       │
│  POST /api/scrape                        │
│  APScheduler → scrape_all() / 60 min    │
└──────────────┬──────────────────────────┘
               │ SQLAlchemy ORM
┌──────────────▼──────────────────────────┐
│         PostgreSQL :5433                 │
│         articles table (UUID PK)         │
└─────────────────────────────────────────┘
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/articles` | List articles (filter by category, search, limit) |
| GET | `/api/stats` | Article counts by category |
| POST | `/api/scrape` | Trigger manual scrape |
| GET | `/api/health` | Health check |

## Project Structure

```
eurofeed-aggregator/
├── backend/
│   ├── app/
│   │   ├── main.py          # FastAPI app, lifespan, startup scrape
│   │   ├── models/          # SQLAlchemy Article model
│   │   ├── routers/         # articles, scrape endpoints
│   │   ├── scrapers/
│   │   │   ├── sources.py   # Source list + category detection
│   │   │   ├── manager.py   # Orchestrates parallel scraping
│   │   │   ├── rss.py       # RSS/Atom scraper (feedparser)
│   │   │   ├── html_scraper.py  # HTML scraper (httpx + BS4)
│   │   │   └── scheduler.py # APScheduler setup
│   │   └── database.py
│   ├── requirements.txt
│   └── Dockerfile
├── src/
│   ├── App.jsx              # Root component, state, API calls
│   ├── components/          # Header, HeroSection, NewsCard, etc.
│   ├── api/news.js          # Axios API client
│   └── data/mockData.js     # Fallback demo data
├── docker-compose.yml
├── vite.config.js
└── start.bat                # Windows one-click launcher
```

## License

MIT
