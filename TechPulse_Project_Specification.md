# TechPulse --- Global Technology News Aggregator

## 1. Project overview

**TechPulse** is a responsive web application that brings technology and
IT news from multiple publishers into one organized, searchable
interface.

Users can explore current stories, browse technology categories, search
by keyword, filter by source/date/language, save articles, and
personalize their news feed.

### Project goals

-   Create a polished, modern technology-news experience.
-   Practice production-style React and TypeScript architecture.
-   Consume and normalize data from a third-party news API and/or RSS
    feeds.
-   Build reusable UI components, data fetching, filtering, routing, and
    persistent user preferences.
-   Provide a responsive experience for desktop, tablet, and mobile.

### Scope and realistic promise

The application aggregates stories from selected sources and APIs. It
should not claim to contain literally every technology article published
worldwide. Coverage depends on API availability, publisher feeds,
language, licensing, and rate limits.

### Target users

-   Technology enthusiasts
-   Developers and IT students
-   Professionals who want a quick overview of technology news
-   Readers interested in AI, hardware, software, cybersecurity,
    startups, and gaming technology

------------------------------------------------------------------------

## 2. Technology stack

### Frontend

  -----------------------------------------------------------------------
  Technology                          Purpose
  ----------------------------------- -----------------------------------
  React                               Component-based user interface

  TypeScript                          Static typing and safer refactoring

  Vite                                Frontend tooling and development
                                      server

  React Router                        Client-side routing

  Tailwind CSS                        Responsive styling and design
                                      system

  TanStack Query                      API fetching, caching, retries, and
                                      loading states

  Zustand                             Lightweight global state for
                                      preferences and UI state

  React Hook Form + Zod               Optional validated forms, such as
                                      profile/preferences

  Lucide React                        Icons

  date-fns                            Date formatting and relative
                                      timestamps
  -----------------------------------------------------------------------

Use current stable compatible versions when creating the project. Avoid
installing unnecessary libraries until a feature needs them.

### Backend

Recommended for a production-style project:

  -----------------------------------------------------------------------
  Technology                          Purpose
  ----------------------------------- -----------------------------------
  Node.js                             Backend runtime

  TypeScript                          Shared language across
                                      frontend/backend

  Express                             REST API

  Zod                                 Request and environment validation

  PostgreSQL                          Persistent users, bookmarks,
                                      preferences, and cached article
                                      metadata

  Prisma                              Database schema, migrations, and
                                      ORM

  Redis (optional, later)             API/cache acceleration and
                                      rate-limit support

  node-cron or a worker (optional)    Periodic feed ingestion
  -----------------------------------------------------------------------

**MVP alternative:** start with React + Vite and a small Express proxy
for the news API. Add PostgreSQL and authentication only when the core
interface works.

### News data providers

Possible sources: - GNews API - NewsAPI - RSS/Atom feeds from selected
technology publishers - Other providers with terms that permit the
intended use

Provider capabilities and free-tier limits can change. Verify current
documentation before implementation.

### Testing and quality

-   Vitest: unit tests
-   React Testing Library: component tests
-   Playwright: end-to-end tests (later)
-   ESLint + Prettier: linting and formatting
-   Git + GitHub: version control and project management

### Deployment

-   Frontend: Vercel, Netlify, or static hosting
-   Backend: Render, Railway, Fly.io, or another Node.js host
-   Database: managed PostgreSQL
-   Environment variables: provider API keys and database credentials

------------------------------------------------------------------------

## 3. High-level architecture

``` text
                  ┌──────────────────────────┐
                  │        Browser          │
                  │ React + TypeScript      │
                  │ UI / Router / Query     │
                  └────────────┬─────────────┘
                               │ HTTPS / REST
                  ┌────────────▼─────────────┐
                  │      Express API        │
                  │ Validation / Services   │
                  │ Provider adapters       │
                  └───────┬─────────┬───────┘
                          │         │
                 ┌────────▼───┐ ┌───▼────────────┐
                 │ News APIs  │ │ PostgreSQL    │
                 │ / RSS      │ │ users, saved, │
                 │ providers  │ │ preferences   │
                 └────────────┘ └───────────────┘
```

### Request flow

1.  The user opens a page or changes a filter.
2.  React Router renders the appropriate page.
3.  TanStack Query requests data from the backend.
4.  Express validates query parameters and calls the relevant service.
5.  The service fetches from a provider or reads cached/database data.
6.  Provider-specific data is normalized into the application's common
    `Article` model.
7.  The API returns normalized JSON.
8.  The UI renders cards, loading states, empty states, or errors.

### Architectural principles

-   Keep provider-specific logic out of React components.
-   Keep API keys on the server; never expose private keys in frontend
    variables.
-   Use one normalized article type across the app.
-   Separate UI components, pages, services, and state.
-   Make API errors and empty results visible to users.
-   Add caching and rate limiting before public deployment.

------------------------------------------------------------------------

## 4. Application features

### MVP --- required features

#### Home page

-   Header with logo, navigation, search, and theme toggle
-   Hero/featured article
-   Latest technology news grid
-   Trending topics section
-   Category shortcuts
-   Article source, date, image, title, and short description
-   Loading skeletons and error/retry states

#### News browsing

-   Categories: AI, Hardware, Software & Development, Cybersecurity,
    Startups, Gaming Tech, Science & Space
-   Latest feed
-   Filter by category
-   Sort by newest
-   Pagination or load-more
-   Responsive grid/list view

#### Search

-   Search by title, keyword, or description
-   Search results page
-   Clear search control
-   Empty-results state
-   Optional filters for source, language, and date

#### Article view

-   Article title and image
-   Publisher/source
-   Published date
-   Description/summary provided by the source
-   Category and tags
-   Link to read the original article
-   Save/bookmark action

Do not republish full publisher articles unless the source license
explicitly permits it. Link users to the original article.

#### Bookmarks

-   Save and unsave articles
-   Bookmarks page
-   Persist locally using localStorage for the MVP
-   Later: account-based bookmarks stored in PostgreSQL

#### Preferences

-   Light/dark theme
-   Preferred categories
-   Preferred language
-   Persist preferences locally for MVP

### Phase 2 --- enhancements

-   User registration and login
-   Cloud-synced bookmarks
-   Personalized home feed
-   Reading history
-   Source selection/blacklist
-   Country and language filters
-   Popular/trending topics based on article frequency
-   RSS source management
-   Notification preferences
-   Advanced sorting and date ranges
-   PWA installation and offline saved metadata

### Optional advanced feature: Global Tech Radar

A dashboard that visualizes which topics appear most frequently across
ingested stories, for example AI chips, cloud computing, cybersecurity,
and robotics.

This should be based on transparent counting/tagging rules, not
presented as a definitive measure of global importance.

------------------------------------------------------------------------

## 5. Pages and routes

  Route               Page        Purpose
  ------------------- ----------- ---------------------------------------
  `/`                 Home        Featured and latest stories
  `/explore`          Explore     Browse all articles and filters
  `/category/:slug`   Category    Articles for one category
  `/search`           Search      Search results and filters
  `/article/:id`      Article     Article details and source link
  `/bookmarks`        Bookmarks   User's saved articles
  `/settings`         Settings    Theme, language, and feed preferences
  `/about`            About       Project purpose and sources
  `*`                 Not Found   Friendly 404 page

For MVP, `/article/:id` can use a provider article ID or a generated
stable ID. If the backend stores articles, use the database ID.

------------------------------------------------------------------------

## 6. Full project folder structure

The following is a proposed monorepo structure. Start with the frontend
and backend folders; add database, workers, and tests progressively.

``` text
techpulse/
├── apps/
│   ├── web/                              # React frontend
│   │   ├── public/
│   │   │   ├── favicon.svg
│   │   │   └── images/
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── router.tsx
│   │   │   │   ├── providers.tsx
│   │   │   │   └── queryClient.ts
│   │   │   ├── assets/
│   │   │   ├── components/
│   │   │   │   ├── layout/
│   │   │   │   │   ├── AppHeader.tsx
│   │   │   │   │   ├── AppSidebar.tsx
│   │   │   │   │   ├── MobileNav.tsx
│   │   │   │   │   ├── Footer.tsx
│   │   │   │   │   └── PageContainer.tsx
│   │   │   │   ├── news/
│   │   │   │   │   ├── ArticleCard.tsx
│   │   │   │   │   ├── FeaturedArticle.tsx
│   │   │   │   │   ├── ArticleListItem.tsx
│   │   │   │   │   ├── ArticleGrid.tsx
│   │   │   │   │   ├── ArticleMeta.tsx
│   │   │   │   │   ├── BookmarkButton.tsx
│   │   │   │   │   └── SourceBadge.tsx
│   │   │   │   ├── filters/
│   │   │   │   │   ├── CategoryTabs.tsx
│   │   │   │   │   ├── NewsFilters.tsx
│   │   │   │   │   ├── SortSelect.tsx
│   │   │   │   │   └── ViewToggle.tsx
│   │   │   │   ├── search/
│   │   │   │   │   ├── SearchBar.tsx
│   │   │   │   │   └── SearchFilters.tsx
│   │   │   │   └── common/
│   │   │   │       ├── Button.tsx
│   │   │   │       ├── EmptyState.tsx
│   │   │   │       ├── ErrorState.tsx
│   │   │   │       ├── LoadingSkeleton.tsx
│   │   │   │       └── Pagination.tsx
│   │   │   ├── features/
│   │   │   │   ├── bookmarks/
│   │   │   │   │   ├── bookmarkStore.ts
│   │   │   │   │   └── useBookmarks.ts
│   │   │   │   ├── preferences/
│   │   │   │   │   ├── preferenceStore.ts
│   │   │   │   │   └── usePreferences.ts
│   │   │   │   └── theme/
│   │   │   │       └── themeStore.ts
│   │   │   ├── hooks/
│   │   │   │   ├── useDebounce.ts
│   │   │   │   └── useNewsQuery.ts
│   │   │   ├── pages/
│   │   │   │   ├── HomePage.tsx
│   │   │   │   ├── ExplorePage.tsx
│   │   │   │   ├── CategoryPage.tsx
│   │   │   │   ├── SearchPage.tsx
│   │   │   │   ├── ArticlePage.tsx
│   │   │   │   ├── BookmarksPage.tsx
│   │   │   │   ├── SettingsPage.tsx
│   │   │   │   ├── AboutPage.tsx
│   │   │   │   └── NotFoundPage.tsx
│   │   │   ├── services/
│   │   │   │   ├── apiClient.ts
│   │   │   │   └── newsService.ts
│   │   │   ├── types/
│   │   │   │   └── article.ts
│   │   │   ├── utils/
│   │   │   │   ├── formatDate.ts
│   │   │   │   ├── articleUtils.ts
│   │   │   │   └── constants.ts
│   │   │   ├── styles/
│   │   │   │   └── index.css
│   │   │   ├── App.tsx
│   │   │   └── main.tsx
│   │   ├── .env.example
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── vite.config.ts
│   │
│   └── api/                              # Express backend
│       ├── src/
│       │   ├── config/
│       │   │   ├── env.ts
│       │   │   └── database.ts
│       │   ├── middleware/
│       │   │   ├── errorHandler.ts
│       │   │   ├── rateLimiter.ts
│       │   │   └── validateRequest.ts
│       │   ├── modules/
│       │   │   ├── news/
│       │   │   │   ├── news.routes.ts
│       │   │   │   ├── news.controller.ts
│       │   │   │   ├── news.service.ts
│       │   │   │   ├── news.schema.ts
│       │   │   │   ├── news.types.ts
│       │   │   │   └── news.mapper.ts
│       │   │   ├── sources/
│       │   │   │   ├── sources.routes.ts
│       │   │   │   └── sources.service.ts
│       │   │   ├── bookmarks/
│       │   │   │   ├── bookmarks.routes.ts
│       │   │   │   └── bookmarks.service.ts
│       │   │   └── preferences/
│       │   │       ├── preferences.routes.ts
│       │   │       └── preferences.service.ts
│       │   ├── providers/
│       │   │   ├── newsProvider.interface.ts
│       │   │   ├── gnews.provider.ts
│       │   │   ├── newsapi.provider.ts
│       │   │   └── rss.provider.ts
│       │   ├── utils/
│       │   │   ├── logger.ts
│       │   │   └── asyncHandler.ts
│       │   ├── app.ts
│       │   └── server.ts
│       ├── tests/
│       ├── .env.example
│       ├── package.json
│       └── tsconfig.json
│
├── packages/
│   └── shared/                           # Optional shared types/constants
│       ├── src/
│       │   ├── article.ts
│       │   └── categories.ts
│       └── package.json
│
├── database/
│   ├── schema.prisma
│   └── seed.ts
├── docs/
│   ├── PROJECT_SPEC.md
│   ├── API.md
│   └── UI_GUIDE.md
├── .gitignore
├── package.json
├── README.md
└── LICENSE
```

You do not need to create every file at the beginning. Build only the
files needed for the first milestone, then expand the structure.

------------------------------------------------------------------------

## 7. Core data models

### Article (frontend/shared type)

``` ts
export type ArticleCategory =
  | "ai"
  | "hardware"
  | "software"
  | "cybersecurity"
  | "startups"
  | "gaming"
  | "science"
  | "other";

export interface Article {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string | null;
  sourceName: string;
  sourceUrl: string;
  articleUrl: string;
  publishedAt: string;
  category: ArticleCategory;
  language?: string;
  country?: string;
  tags?: string[];
}
```

### Database entities (later)

-   `User`: id, email, passwordHash, createdAt
-   `Article`: id, providerId, title, description, imageUrl, sourceName,
    sourceUrl, articleUrl, publishedAt, category, language, country,
    createdAt
-   `Bookmark`: id, userId, articleId, createdAt
-   `UserPreference`: id, userId, categories, language, theme, updatedAt
-   `NewsSource`: id, name, url, providerType, enabled, language,
    country

Avoid storing duplicate articles. Use a unique provider identifier when
available; otherwise use a normalized article URL as a deduplication
key.

------------------------------------------------------------------------

## 8. Backend API design

Suggested REST endpoints:

  Method     Endpoint                Purpose
  ---------- ----------------------- --------------------------------------
  `GET`      `/api/health`           Health check
  `GET`      `/api/news`             Latest news with filters
  `GET`      `/api/news/:id`         Article metadata
  `GET`      `/api/news/search?q=`   Search articles
  `GET`      `/api/categories`       List categories
  `GET`      `/api/sources`          Available publishers
  `GET`      `/api/trending`         Trending topics
  `GET`      `/api/bookmarks`        User bookmarks (later/authenticated)
  `POST`     `/api/bookmarks`        Save article
  `DELETE`   `/api/bookmarks/:id`    Remove bookmark
  `GET`      `/api/preferences`      Read user preferences
  `PUT`      `/api/preferences`      Update preferences

Example news query:

``` text
GET /api/news?category=ai&sort=newest&page=1&limit=20
```

Validate `page`, `limit`, category, language, and date parameters. Set a
reasonable maximum page size.

Example response:

``` json
{
  "items": [],
  "page": 1,
  "limit": 20,
  "total": 0,
  "hasMore": false
}
```

------------------------------------------------------------------------

## 9. Frontend state and data strategy

Use TanStack Query for server data: - Latest news - Category feeds -
Search results - Sources - Trending topics

Use Zustand for client state: - Theme - Selected categories - Grid/list
preference - Local bookmarks (MVP)

Use URL query parameters for shareable filters: - `?category=ai` -
`?q=cloud` - `?sort=newest` - `?page=2`

This lets users refresh or share a filtered page without losing the
current search.

### Caching

-   Cache news requests for a short period, for example 5--15 minutes,
    depending on provider limits.
-   Avoid fetching the same query repeatedly.
-   Use server-side caching for public API results.
-   Respect provider rate limits and terms of service.

------------------------------------------------------------------------

## 10. UI and design system

### Visual direction

-   Dark editorial theme as the default
-   Deep navy/charcoal background
-   White or near-white primary text
-   Electric blue accent
-   Large featured story
-   Clear hierarchy between headlines, source, and metadata
-   Card-based responsive grid
-   Optional light theme

### Responsive behavior

-   Desktop: sidebar + multi-column news grid
-   Tablet: compact navigation + two-column grid
-   Mobile: bottom navigation or collapsible menu + single-column feed

### Shared UI states

Every data-driven page should handle: - Loading - Success - Empty
results - API error - Offline/network failure - Missing image

Use fallback images or a neutral image placeholder when article images
are missing.

------------------------------------------------------------------------

## 11. Security, reliability, and responsible use

-   Keep provider API keys in backend environment variables.
-   Never commit `.env` files.
-   Add rate limiting to public backend endpoints.
-   Validate and sanitize user-provided search/filter input.
-   Restrict outbound provider requests to known provider domains to
    reduce SSRF risk.
-   Use HTTPS in production.
-   If authentication is added, hash passwords with a suitable
    password-hashing algorithm and use secure session/token handling.
-   Do not scrape websites in ways that violate their terms.
-   Respect RSS/API licensing, attribution requirements, and publisher
    links.
-   Store only article metadata needed for the application; link to the
    original publisher for full content.
-   Provide source attribution clearly.

------------------------------------------------------------------------

## 12. Development milestones

### Milestone 1 --- UI prototype

-   Create Vite React TypeScript project
-   Add Tailwind and React Router
-   Build header, sidebar, category tabs, article cards
-   Use local mock article data
-   Create Home, Explore, Search, Bookmarks, and Settings pages
-   Make layout responsive

**Deliverable:** a complete clickable UI with mock data.

### Milestone 2 --- News API integration

-   Create Express backend
-   Add provider adapter
-   Protect API key with environment variables
-   Normalize provider response to `Article`
-   Connect frontend through TanStack Query
-   Add loading, error, and empty states

**Deliverable:** real news displayed in the application.

### Milestone 3 --- Core interactions

-   Search
-   Category filtering
-   Sort and pagination
-   Bookmark/unbookmark
-   Theme preferences
-   Persist bookmarks/preferences in localStorage

**Deliverable:** usable MVP.

### Milestone 4 --- Persistence

-   Add PostgreSQL and Prisma
-   Create users, articles, bookmarks, and preferences
-   Add authentication if needed
-   Sync bookmarks/preferences across devices

**Deliverable:** full-stack application with persistent data.

### Milestone 5 --- Production readiness

-   Add tests
-   Add caching and rate limiting
-   Improve accessibility and performance
-   Configure deployment and environment variables
-   Add monitoring/logging
-   Write README and screenshots

**Deliverable:** deployed portfolio project.

------------------------------------------------------------------------

## 13. Initial task checklist

Start with these tasks in order:

-   [ ] Create repository `techpulse`
-   [ ] Scaffold React + TypeScript + Vite
-   [ ] Install Tailwind CSS, React Router, TanStack Query, Zustand, and
    Lucide React
-   [ ] Define `Article` and `ArticleCategory` types
-   [ ] Create 12--20 mock article objects
-   [ ] Build the application layout
-   [ ] Build reusable `ArticleCard`
-   [ ] Build featured article section
-   [ ] Build category tabs and search bar
-   [ ] Create Home and Explore pages
-   [ ] Add responsive styling
-   [ ] Add bookmarks with localStorage
-   [ ] Create backend Express app
-   [ ] Implement `/api/news`
-   [ ] Connect news provider and map results to `Article`
-   [ ] Add loading/error/empty states
-   [ ] Deploy frontend and backend

------------------------------------------------------------------------

## 14. Definition of done for the MVP

The MVP is ready when: - The site works on desktop and mobile. - News is
fetched from at least one permitted provider. - Users can browse
categories and search news. - Users can open the original publisher
article. - Users can save and remove bookmarks. - Theme and basic
preferences persist. - API keys are not exposed in the browser. -
Loading, empty, and error states are handled. - The README explains
setup, environment variables, and deployment.

------------------------------------------------------------------------

## 15. Suggested repository README summary

> TechPulse is a global technology news aggregator built with React,
> TypeScript, and Node.js. It brings technology stories from multiple
> publishers into a clean, responsive interface with category browsing,
> search, bookmarks, and personalized preferences. The project focuses
> on modern frontend architecture, API integration, reusable components,
> and responsible source attribution.

**Recommended starting point:** complete Milestone 1 with mock data
first. Once the UI and component structure are stable, add the backend
and real news provider.
