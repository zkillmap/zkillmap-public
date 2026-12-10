# Architecture

```
zKillboard R2Z2 ──> poller ──> indexer ──> Postgres (30 days of kills)
                                  │              │
                     ESI + SDE ───┘              ├──> ain-api (/v1, site routes) ──> browser
                                                 │
                                  sse-server <───┘ (live kills) ─────────────────> browser
ESI, EVE-Scout ──> jobs (activity, sov, FW, affiliation, Thera, history) ──> Postgres / Redis
```

## Services

| Service | Role |
|---|---|
| `indexer` | Polls zKillboard's R2Z2 feed, enriches each killmail from ESI and the static data, writes Postgres and Redis counters, publishes to the SSE server. A fallback path keeps ingesting through a proxy if the direct feed is rate limited. |
| `jobs` | Scheduled modules: system jumps and kills per hour, sovereignty and timers, faction warfare, affiliations, Thera and Turnur connections, battle detection, market history, the weekly report, retention. Applies database migrations on start. |
| `ain-api` | The site's routes and the public `/v1` API. |
| `sse-server` | Pushes enriched kills to browsers with filters in the query string and replay of recent events on reconnect. |
| Postgres 18 | Kills, attackers, system activity, sovereignty, battles, weekly reports. Weekly partitions, dropped whole once outside the 30 day window; each weekly report is stored whole and kept. |
| Redis | Ingest queue, stats counters, static data, caches and job state. |

The frontend is a static build served from a CDN. It talks to the API and the SSE stream, and to
ESI directly for anything personal or live per item (market orders, and character data through
the API after EVE SSO).

## Frontend

React 19 and Vite 8, state in Zustand, styles in Tailwind 4. The map, battle replay and fronts are
three.js scenes through React Three Fiber. The fitting views embed EVEShipFit, loaded only when a
fit is first opened. Views are lazy-loaded per tab and every view state lives in the URL.

The embeds (`/embed/map`, `/embed/battle/{id}`) are a separate small entry point without the
site's header or sign-in. The build also writes a plain landing page per tab and per weekly
report (with preview images), a sitemap, `robots.txt` and `llms.txt`, so search engines and link
previews get real content without running the app.

## Data limits

- Kills are kept for 30 days. Weekly reports are kept after that.
- Killmails record where the victim died, not attacker positions or movement. Battle replays show
  deaths in place.
- ESI caches most endpoints for minutes; views refresh on the cache expiry rather than polling
  faster.
