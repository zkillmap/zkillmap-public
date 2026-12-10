# zKillMap

[![Live](https://img.shields.io/badge/live-zkillmap.com-2ea043?style=for-the-badge)](https://zkillmap.com)

zKillMap shows EVE Online kills on a map of New Eden as they happen: who died, in what, to whom,
for how much and where. It also detects battles and replays them in 3D, tracks faction warfare and
sovereignty, and has a market browser, a fitting tool and, if you log in with EVE, your own
characters.

You don't need an account for the map, feed, battles, fronts, market or fittings. EVE login is
optional and only asks for the permissions you tick.

It isn't a replacement for [zKillboard](https://zkillboard.com). Every kill comes from zKillboard's
feed and links back to it; zKillMap is a different way to look at the same kills: on a map, as
battles, as fronts and as a year of history.

At the time of writing that is about 14,000 kills a day, around 1,400 battles a week, and daily
history going back to 9 December 2025.

[![The zKillMap intro: a station siege](docs/images/intro.webp)](docs/images/intro.mp4)

<sub>A clip from the intro. [Watch the full intro with sound](docs/images/intro.mp4) (33 s), or [play it live](https://zkillmap.com/intro/).</sub>

![The map with the live kill feed](docs/images/map-3d.webp)

## What's in it

| Tab | What it shows |
|---|---|
| **Map** | New Eden in 2D or 3D with kills arriving live, wormhole space and the Abyssal zone, stargate traffic |
| **Feed** | The kill stream as cards, rows or tiles, with filters for role, ship class, value, space, region |
| **Battles** | Fights detected automatically, a year back, replayed in 3D at the real positions where ships died; live view of fights in progress |
| **Warfront** | Faction warfare for your militia: contested systems, victory point pressure, the warzone map |
| **Sov** | Nullsec sovereignty: holders, timers, ADM, stale space, region pressure, recent movements |
| **News** | This week in New Eden (the weekly report), and Archives: a year of kills per pilot, corp, alliance and kind of space |
| **Character** | Your characters after EVE login: skills, queue and planner, wallet, assets, mail, fittings |
| **Fittings** | A full fitting tool built on [EVEShipFit](https://eveship.fit): in-game style stats, save to your browser, share a link, or push to EVE |
| **Market** | Live order books read from ESI by your browser, up to a year of price history, hub spreads, kill data |
| **Wanderer** | A hosted [Wanderer](https://github.com/wanderer-industries/wanderer) wormhole mapper |

The site is built with phones in mind as well as desktops. Pick a dark or light theme, a faction theme (Amarr, Caldari, Gallente,
Minmatar, ORE, Sisters of EVE, Triglavian, EDENCOM), or build one from any alliance or corporation
logo. Details and screenshots for each are in [docs/FEATURES.md](docs/FEATURES.md).

Every Monday the **State of New Eden** report sums up the week before: what died, the biggest
fights, sovereignty gained and lost, faction warfare flips, who recruited and who bled pilots,
and J-space. It opens the **News** tab, and past weeks stay readable at [zkillmap.com/report](https://zkillmap.com/report). The
live kill map and battle replays can also be embedded on another site.

<p>
  <img src="docs/images/battles.webp" width="49%" alt="Battle replay: a 470-pilot fight in T-HMWP at 2x speed">
  <img src="docs/images/feed.webp" width="49%" alt="Feed: 50B+ kills with a fit card open">
</p>
<p>
  <img src="docs/images/warfront.webp" width="49%" alt="Warfront">
  <img src="docs/images/sov.webp" width="49%" alt="Sovereignty">
</p>
<p>
  <img src="docs/images/market.webp" width="49%" alt="Market">
  <img src="docs/images/fittings.webp" width="49%" alt="Fittings">
</p>
<p>
  <img src="docs/images/news.webp" width="49%" alt="News: this week's State of New Eden report">
  <img src="docs/images/archives.webp" width="49%" alt="News, Archives: a year of alliance kills, with the right-click menu">
</p>

## How it works

Kills come from zKillboard's R2Z2 feed, are enriched with ESI and the static data export, stored
for 30 days in Postgres and pushed to browsers over Server-Sent Events. Daily totals and detected
battles are kept beyond that, and the past year was filled in from the
[EVE Ref](https://everef.net) killmail archive, which also serves older fights for replay. Separate jobs collect
system activity, sovereignty, faction warfare, affiliations and Thera connections from ESI and
EVE-Scout. The frontend is React with three.js through React Three Fiber.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the services and data flow.

| Layer | Stack |
|---|---|
| Frontend | React 19, Vite 8, three.js 0.186, React Three Fiber 9, Zustand 5, Tailwind 4 |
| Backend | Node services (poller and indexer, scheduled jobs, API, SSE), Postgres 18, Redis |
| Fittings | [EVEShipFit](https://github.com/EVEShipFit/eveship.fit) engine and editor (MIT) |

## API

The data behind the site is open to other tools: a read-only REST API at `api.zkillmap.com/v1`
and a live kill stream over Server-Sent Events, with no key or account. Endpoints, filters and
limits are in [docs/API.md](docs/API.md), along with the weekly report routes and the iframe
snippets for embedding the map or a battle replay. Small working clients (MIT) are in
[examples/](examples).

## Privacy and EVE login

Logging in is optional. When you do, you choose the features in a list, and EVE asks only for the
scopes those features need:

| Feature | What it lets zKillMap do | Where you see it | What's stored |
|---|---|---|---|
| Navigation | Set destination and waypoints, show where you are and what you fly, open info windows, name structures | Your pilots on the map; Set destination in the system menus on the map and Warfront | Nothing beyond the login |
| Notifications | Read in-game notifications (structure attacks, wars, sov) and alert on them | Pop-up alerts on any tab, browser notifications when the tab is hidden | The notifications, 7 days |
| Assets | Read the items in your hangars, ships and containers | Character › Assets | The latest asset list |
| Skills, Implants and clones | Read skills, the queue, implants, home station and jump clones | Character › Overview and Skills | Nothing; read from EVE when you look |
| Wallet | Read balance, journal and market transactions | Character › Wallet | 90 days of journal and transactions |
| Fittings | Read your saved fits and save new ones (it never fits a ship) | Character › Fittings, and the fitting tool | Nothing |
| Mail, Organise mail, Send mail | Read mail; mark read or delete; send, only when you press Send after a preview | Character › Mail | Nothing; mail is read from EVE each time |

The login itself keeps your character's name and ID and its EVE tokens, encrypted (AES-256-GCM), plus your Discord ID if you link Discord for roles.
Turning a feature off deletes the data it stored. "Forget character" in the account menu deletes that
character and its tokens, and forgetting your last character deletes the account and its settings.
You can also revoke access at any time on EVE's [third-party applications](https://community.eveonline.com/support/third-party-applications/)
page.

Visitor logs: like any web server, zKillMap sees the IP address of everyone who connects. With each
visit it logs the IP, user agent, a random ID kept in your browser's local storage, the view and
filters you have open and searches made on the site, to see what is used and to catch bots and
abuse. Countries come from a local DB-IP database, so IPs aren't sent anywhere for that. These logs,
and the web server's access logs, are deleted after 30 days; daily unique-visitor counts are
one-way hashes. The public statistics page never shows an IP, the random ID or a character.
Cloudflare serves the site and counts page views without cookies. Nothing is sold or shared.
Google Analytics loads only if you accept it in the consent banner. The full text is under
Privacy / Legal at the bottom of the site's sidebar.

## Discord

The [zKillMap Discord](https://discord.gg/2tXfA5QqAp) has slash commands on the same data
(`/battle`, `/price`, `/system`, `/route`, `/stats`), link previews for battles and systems, roles
from your EVE login, and Alfred, a bot you can ask about pilots, systems, routes and items. It's
also the place for questions, bug reports and ideas (what changed in each release is posted in
#changelog), or [open an issue](https://github.com/zkillmap/zkillmap-public/issues) here.

## Credits

Kill data from [zKillboard](https://zkillboard.com) (thanks, Squizz) and the
[EVE Ref](https://everef.net) killmail archive. Game data from ESI and the
EVE static data export. Wormhole connections from [EVE-Scout](https://www.eve-scout.com).
The fitting tool's engine and window are [EVEShipFit](https://eveship.fit) (MIT). Visitor countries
use [DB-IP](https://db-ip.com)'s IP to Country Lite database (CC BY 4.0). Explosion
volumes in the intro are JangaFX's free CC0 set.

EVE Online and all related logos and other elements are trademarks of Fenris Creations hf.
zKillMap is a third-party tool and is not affiliated with Fenris Creations.
