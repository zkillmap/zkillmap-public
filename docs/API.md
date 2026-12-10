# zKillMap API

zKillMap's public data is open to other tools: the same API and live stream the site uses.
Read-only, no key, no account.

| | URL |
|---|---|
| REST API | `https://api.zkillmap.com/v1/...` |
| Live kill stream (SSE) | `https://live.zkillmap.com/sse` |

Working examples are in [`examples/`](../examples).

## Using it well

- **GET only, JSON.** Every response is `{ "data": ..., "meta": { "generated_at": ..., ... } }`.
  Errors are `{ "error": "..." }` with a 4xx status and a readable message; a 5xx carries a
  `request_id` to quote. A `404` on an entity route can also mean "no data for it in the window"
  (an alliance with no kills this week, a region that isn't scored).
- **CORS is open** on `/v1` (`Access-Control-Allow-Origin: *`), so browser apps can call it
  directly. The live stream only answers zKillMap's own origins in a browser; read it from a
  server or script instead (see below).
- **Rate limit:** per IP, a bucket of 600 requests refilled at 10 per second. Most routes cost 1;
  routes that aggregate over the 30-day store cost 10 (alliance and corporation profiles, sov
  alliances, FW leaderboards, reports, kills, activity and ISK, region pressure). Over the limit
  you get `429` with `Retry-After` in seconds.
- **Caching:** responses carry `Cache-Control: public, max-age=60` (some less). Polling faster
  than that returns the same data.
- **Send a User-Agent** that names your tool and a way to reach you, so a problem can be raised
  with you before it is blocked.
- **Retention:** kills and derived data cover the last 30 days.
- **IDs** are EVE's: solar system, region, constellation, alliance, corporation, character,
  faction and type ids as ESI uses them. Names are included alongside ids in most responses.

## Kills

### `GET /v1/kills`

The kill feed, newest first, over the full 30 days. Each kill is the enriched killmail: victim
and attackers with names, ship classes, values from zKillboard, location (nearest celestial),
wormhole class, and labels. The victim's fitting is left out (`victim.item_count` instead).

| Param | Meaning |
|---|---|
| `limit` | 1-100 (default 50) |
| `cursor` | `meta.next_cursor` from the previous page, to page back |
| `alliance_id`, `corporation_id` | involving this alliance or corporation (comma list) |
| `filters_main` | `loss`, `kill`, `assist`; `solo`, `fleet`, `npc`; `hide-pods`, `hide-structures`, `hide-trash` |
| `filters_space` | `hs`, `ls`, `ns`, `poch`, `wh`, `ab` |
| `filters_region`, `filters_system` | region or solar system ids (comma list) |
| `filters_isk` | value buckets, or a range like `5m-2b` |
| `filters_ship` | ship class, with `filters_ship_target=victim\|attacker\|either` |
| `filters_attacker_ship` | attacker ship type ids |
| `filters_faction` | militia faction ids; `filters_front=1` for militia-on-militia fights only; `filters_side=kill:<id>\|loss:<id>` |
| `search_query`, `search_in` | name search; `search_in=victim\|fb\|assist` |

A page stops at `limit` matches or a scan budget. `meta.partial: true` with a `next_cursor` means
nothing more matched in what was read: keep paging.

### Live stream: `GET https://live.zkillmap.com/sse`

Server-Sent Events, one `kill` event per killmail as zKillMap ingests it (seconds after
zKillboard). Takes the same filter params as `/v1/kills`, so a stream and a page with the same
query show the same kills. Each event's `id` is the zKillboard R2Z2 sequence: reconnect with
`Last-Event-ID` (or `?last_event_id=`) to replay what you missed from a short buffer. Comment
lines (`: ping`) keep the connection alive. At most 20 connections per IP.

## Battles

| Route | |
|---|---|
| `GET /v1/battles` | Detected fights. `hours=24`, `min_kills=20`, `one_sided=0\|1`, `big=0\|1`, `system`, `region`, `limit=50`, `before=<iso>` (paging: `meta.next_before`) |
| `GET /v1/battles/{id}` | One battle: systems, sides, timeline, kills. Older than 30 days: `meta.archived` gives load progress; poll until `state` is `done` |
| `GET /v1/history/leaderboard` | Top 50 over the kept history (since 2025-12). `kind=pilots\|corporations\|alliances`, `by=kills\|isk\|losses\|isk_lost\|solo`, `months=1\|3\|6\|12` |
| `GET /v1/history/space` | One kind of space per day: ship/pod/NPC kills, ISK, busiest regions and systems, biggest fights. `space=w\|f\|n\|l\|h\|p` (wormhole, FW warzones, null, low, high, Pochven), `days=365` (1-400) |
| `GET /v1/history/{alliances\|corporations}/{id}` | One group per day from the kept history: kills, losses, solo, ISK. `days=365` (1-400) |
| `GET /v1/replay/system` | Kills in one system over a window for replay: `system`, `from`, `to` (ISO, up to 31 days) |

## Sovereignty

| Route | |
|---|---|
| `GET /v1/sov/systems` | Every claimed system: `claim`, `alliance`, `region` |
| `GET /v1/sov/systems/{id}` | One system's sov, structures and history |
| `GET /v1/sov/alliances` | Holders ranked: `limit` 1-200 |
| `GET /v1/sov/alliances/{id}` | One holder's space |
| `GET /v1/sov/timers` | Upcoming and active timers: `hours` 1-24 |
| `GET /v1/sov/campaigns` | Campaigns: `ended_hours` 0-720 |
| `GET /v1/sov/changes` | Recent flips: `hours` 1-720, `alliance` |
| `GET /v1/sov/pressure` | Systems under pressure: `hours`, `sort=sov\|kills\|isk\|jumps`, `limit` |
| `GET /v1/sov/stale` | Claimed space nobody uses: `by=alliance\|region\|system`, `days` 1-30, `limit` |
| `GET /v1/sov/map` | Map layer: `region`, `alliance`, `days`, `activity_hours` |
| `GET /v1/sov/upgrades` | Infrastructure hub upgrades |

## Faction warfare

| Route | |
|---|---|
| `GET /v1/fw/factions`, `/v1/fw/factions/{id}` | Militias and their standing |
| `GET /v1/fw/factions/{id}/report` | A militia's report: `hours`, `activity_hours` |
| `GET /v1/fw/systems`, `/v1/fw/systems/{id}` | Warzone systems: `faction`, `contested`, `hours` 1-720 |
| `GET /v1/fw/map` | Warzone map layer: `hours`, `activity_hours` |
| `GET /v1/fw/front` | One front: `faction=A,B[,P]`, `window=6h\|24h\|72h\|7d` |
| `GET /v1/fw/contest` | Most contested systems: `hours` 1-168, `limit` |
| `GET /v1/fw/changes` | Occupancy changes: `hours` 1-720, `faction` |
| `GET /v1/fw/campaigns` | Active campaigns: `faction` |
| `GET /v1/fw/kills` | Militia kills: `faction` (required), `system`, `cursor`, `limit` |
| `GET /v1/fw/activity` | Militia activity: `faction` (required), `hours` 1-24 |
| `GET /v1/fw/isk` | ISK destroyed by militia: `faction` (required: one warzone's militias), `window=24h\|7d\|30d` |
| `GET /v1/fw/leaderboards` | `board`, `metric`, `period`, `day` |
| `GET /v1/fw/geo` | Geometry for warzone systems: `ids` |

## Activity and regions

| Route | |
|---|---|
| `GET /v1/systems/{id}/activity` | Hourly jumps and ship, pod and NPC kills: `hours` 1-720 |
| `GET /v1/activity/top` | Busiest systems: `metric=jumps\|ship_kills\|pod_kills\|npc_kills`, `hours` 1-24, `region`, `limit` 1-100 |
| `GET /v1/activity/jumps` | Every system's jumps in the latest hour, compact |
| `GET /v1/regions/pressure` | Low and null-sec regions ranked by fighting: `limit` 1-100 |
| `GET /v1/regions/{id}/pressure` | One region: `hours` 1-720 |
| `GET /v1/stats/kpm` | Kills per minute now, with 24 h of 5-minute buckets |

## Alliances, corporations, characters

| Route | |
|---|---|
| `GET /v1/search` | Name search: `q`, `type`, `limit` |
| `GET /v1/alliances/{id}`, `/v1/corporations/{id}`, `/v1/characters/{id}` | Entity summary |
| `GET /v1/alliances/{id}/profile`, `/v1/corporations/{id}/profile` | Activity profile: `days` 1-30 |
| `GET /v1/affiliation/changes` | Corp and pilot moves: `hours`, `limit`, `alliance` |
| `GET /v1/affiliation/flows` | Where pilots move between alliances: `hours` 1-720, `alliance`, `limit` |
| `GET /v1/affiliation/alliances` | Alliance member changes: `days` 1-30 |
| `GET /v1/affiliation/corporations` | Corporation changes: `days`, `sort=movers\|members\|change\|pilots`, `dir`, `alliance`, `limit` |

## Wormholes, incursions, industry, market

| Route | |
|---|---|
| `GET /v1/thera` | Current Thera and Turnur connections (from EVE-Scout): `near={system}` |
| `GET /v1/thera/history` | Connection history: `days` 1-30, `by=region\|system`, `hub`, `limit` |
| `GET /v1/incursions`, `/v1/incursions/{constellation_id}` | `state`, `space`, `ended_days` 0-30 |
| `GET /v1/industry/systems`, `/v1/industry/systems/{id}` | Cost indices: `activity`, `order=low\|high`, `space`, `region`, `limit`, or `ids` |
| `GET /v1/stations` | NPC stations: `system` (comma list) |
| `GET /v1/market/tree` | Market groups |
| `GET /v1/market/{type}/history` | Daily price history |
| `GET /v1/market/{type}/kills` | How many of the type were destroyed |
| `GET /v1/market/locations` | Station and structure names: `ids` |

Live order books are not served here: the site reads them from ESI in the browser.

## Weekly report

The State of New Eden report: one week of kills, battles, sovereignty, faction warfare,
alliance movement, region pressure and J-space (with Thera and Turnur), built every Monday for
the ISO week before it
(weeks are `YYYY-WW`, Monday to Sunday UTC). Reports are kept after the 30-day kill window, so
older weeks stay readable.

| Route | |
|---|---|
| `GET /v1/reports` | Recent reports, newest first: week, dates, headline lines and totals. `limit=12` (1-104) |
| `GET /v1/reports/weekly` | The latest report in full |
| `GET /v1/reports/weekly/{YYYY-WW}` | One week's report. `meta.previous` and `meta.next` name the neighbouring weeks |

A week's report doesn't change once built, so `/weekly/{week}` is cached for an hour.

## Embedding

Two zKillMap views can be put on another site in an iframe: the live kill map and a battle
replay. Embeds have no header or sign-in, carry a small zKillMap link, and may be framed by any
site. They are not indexed by search engines.

Live kill map, optionally filtered:

```html
<iframe src="https://zkillmap.com/embed/map?region=10000035&view=2d"
        width="960" height="600" style="border:0" loading="lazy"
        title="Live EVE Online kills on zKillMap" allowfullscreen></iframe>
```

| Param | |
|---|---|
| `region` | Region ids (comma list) |
| `system` | One system id: the map opens on it. Several: only kills in those systems |
| `alliance`, `corp` | Only kills involving these alliance or corporation ids |
| `space` | `hs`, `ls`, `ns`, `wh`, `poch`, `ab` (comma list) |
| `isk` | Value range: `1b-` (1B and up), `100m-1b` |
| `ship` | Ship class, such as `Capital` or `Frigate` |
| `view` | `2d` or `3d` (default) |
| `feed=0` | Hide the kill list beside the map |
| `theme=light` | Light theme |

Battle replay (the id is the one in a `/v1/battles` result or a site battle link):

```html
<iframe src="https://zkillmap.com/embed/battle/s30002895-1796706075?autoplay=0"
        width="960" height="600" style="border:0" loading="lazy"
        title="Battle replay on zKillMap" allowfullscreen></iframe>
```

`t` starts at a moment (seconds into the fight), `speed` sets the playback speed, `autoplay=0`
waits for a click.

## Stability

Routes and fields listed here are what the site itself relies on and change rarely; additions
are not announced. Fields not listed may change. Anything outside `/v1` (such as `/webhook/*`)
and the account routes (`/v1/auth`, `/v1/character`, `/v1/assets`, `/v1/intel`, `/v1/companion`,
`/v1/wh`, `/v1/nav`) are for zKillMap itself and are not part of the public API.
