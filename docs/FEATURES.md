# zKillMap features

Every view has its own URL (`?view=...`), so any screen can be bookmarked or shared.

## Map

![Map](images/map-3d.webp)

New Eden in 2D (the official map layout) or 3D (real coordinates from the static data export).
Wormhole space sits on stacked class rings and the Abyssal zone below the cluster.

- Kills appear on their system as they happen, with a shockwave sized by value. In 2D they stack
  into cards you can flip through and fan out.
- Saved views (New Eden, Cluster, Anoikis, Abyssal, Home, plus five of your own) on keys 1 to 9.
- The camera can fly to a kill or system, follow a tracked kill, or jump to big kills by itself.
- HD mode adds bloom, rotating wormhole rings and traffic along stargates from the real hourly
  jump counts.
- Keyboard flight (WASD, arrows, Shift), system and region search, fullscreen.

## Feed

![Feed: 50B+ kills with a fit card open](images/feed.webp)

The live kill stream with three layouts: full cards, compact rows for scanning, and a mosaic of
tiles coloured by value. New kills pulse on arrival, longer for expensive ones.

- **Filters:** role (kill, loss, solo, fleet, NPC), ship class, value brackets from under 10M to
  over 50B, space type (high, low, null, Pochven, wormhole, Abyssal), region, and hiding pods,
  structures or rookie ships.
- **Search** covers systems, characters, corporations and alliances across all 30 days.
- **Tracking:** follow up to four alliances or corporations, each in its own colour, with kills,
  losses, ISK, efficiency and active pilots. Lurker mode highlights them in the global feed; focus
  mode shows only them. Lists export and import as JSON.
- **Stats bar:** kills per minute with trend, 24 hour totals, value spread and an hourly heatmap
  against yesterday and the 30 day average.

## Battles

![Battles](images/battles.webp)

Fights are detected automatically and listed by size and recency, going back a year. Opening one
replays it in 3D on the grid where it happened, each death appearing at its true position and
moment. Fights older than the 30-day kill window load their killmails from the EVE Ref archive the
first time someone opens them, with a progress count while they load.

- Sides are worked out from who shot whom, with kills, losses and ISK per side.
- Hotspots group deaths by grid; a timeline scrubs, pauses and steps kill by kill.
- Paste a battle report or zKillboard related link to replay any fight ("Watch it in 3D").
- Share links open at a chosen moment, and preview in Discord with the system, kills and ISK.
- Hide pods drops capsules from the list, timeline and totals.
- A live view follows a fight still in progress.

Killmails carry where a ship died, not how anything moved, so a replay shows deaths in place and
never invents flight paths.

## Warfront

![Warfront](images/warfront.webp)

Faction warfare from your militia's point of view. Pick the side you fly for and the front, the
colours and the kill tags follow.

- War balance, a victory point pressure gauge, and the ISK war over 24 hours, 7 days and 30 days.
- **Contested now:** every contested system with a tug-of-war bar, its speed, whether it is heating
  up or cooling down, and the time to flip.
- The warzone map in 2D or 3D with vulnerable systems marked and live kills pulsing.
- System detail with a 72 hour contest chart, and a killstream of militia kills only.

## Sov

![Sovereignty: a region by holder, with a system selected](images/sov.webp)
![Sovereignty: all of nullsec by holder](images/sov-overview.webp)

Nullsec sovereignty on a map coloured by holder, with ADM, open timers and recent fights.

- **Timers:** upcoming and running campaigns with countdowns, defender and ADM.
- **Stale space:** claimed systems nobody is using.
- **Region pressure:** where activity is rising, ranked.
- **Movements:** sov flips, corporation moves and pilot flows, with a +/- history per alliance and
  corporation.
- Alliance and system cards with holdings, ADM and activity.

## Character

Log in with EVE Online and pick which features each character shares. Nothing is requested you
did not tick, and every feature can be enabled later from its own card.

- **Overview:** portrait, affiliation, skill points, training and what is enabled.
- **Skills:** the catalogue, the live queue and a planner seeded from it.
- **Fittings:** your saved fits in the in-game style fitting wheel, editable, with "+ New fit".
- **Mail:** labels and lists, a reader and, if granted, compose and reply. Fitting links in mail
  open in the fitting tool.
- **Wallet:** balance, 30 days of income and spending by kind, journal and transactions. "Hide
  amounts" blurs every figure for streaming.
- **Assets:** everything you own across characters, by location, with set destination and
  waypoint actions.

## Fittings

![Fittings](images/fittings.webp)

A fitting tool for everyone, logged in or not. The engine, the fitting window and the item
browser are [EVEShipFit](https://eveship.fit) (the EVEShipFit team's open-source project, MIT), embedded
whole: its in-game style wheel, the statistics and the dogma engine that computes them are its
work. zKillMap adds your characters' skills, saving to EVE, and opening any kill's fit in it.
Every fit can also be opened on eveship.fit itself.

- Skill presets when logged out, your character's real skills when logged in.
- Save in the browser, copy as EFT, share as a link, or save to one or all characters in EVE.

## Market

![Market](images/market.webp)

The live order book for any item, read by your browser straight from ESI, across one region or
all of them.

- Best buy and sell, spread, depth and the order lists, refreshed as ESI's cache expires.
- Daily price history with volume over 30 days, 90 days, 6 months or a year, ships lost per day on the same chart, and price spreads between the trade hubs.
- From killmails: how much was destroyed or dropped, and where it dies most.

## Wanderer

A hosted instance of [Wanderer](https://github.com/wanderer-industries/wanderer), the open source
wormhole mapper, inside the site. Wanderer keeps its own EVE login and maps.

## News

![News: this week's State of New Eden report](images/news.webp)
![Archives: a year of alliance kills, with the right-click menu](images/archives.webp)

The News tab has two parts: **This week**, the weekly report below, and **Archives**, a year of
daily kill totals (from the EVE Ref killmail archive) after the live 30-day window: leaderboards of
pilots, corporations and alliances by kills, losses and ISK over 1 to 12 months, a history page per
alliance or corporation, and kills by kind of space (highsec, lowsec, nullsec, faction warfare,
Pochven, J-space, Abyssal). Every column sorts.

### This week

The State of New Eden, one page per week: what died and what it cost, the biggest fights,
sovereignty gained and lost by alliance, faction warfare flips, who recruited and who bled
pilots, the regions under most pressure, and J-space: the wormhole groups that destroyed the
most, kills by class, the busiest systems and the structures that died (evictions included), with
Thera and Turnur in a line. Each section pairs a ranked table with a card and minimap: point at an
alliance and its gains and losses light up on the map, with its systems held and members over the
last 31 days underneath. Every row links into the tab that has the detail, and right-clicking a
row or a minimap system opens the same menus as the rest of the site. Past weeks stay readable
after the 30-day kill window.

A new report is built every Monday for the week before. The amber "This week" pill on the Map,
Sov and Warfront views (and a banner on Battles and a card in the Feed) opens it, and a link to a
report shows a preview card of that week in Discord and other chat apps.

Sov's Timers, Stale space, Region pressure and Movements tabs use the same layout: the selected
row's card with its region's minimap, the ranked table, a summary beside it.

## Embeds

The live kill map and battle replays can be put on another site, such as an alliance page or a
forum post, with an iframe. The map embed takes the site's filters (region, alliance, space,
value, ship class). Snippets are in the [API docs](API.md#embedding).

## Phones

![Mobile feed](images/mobile-feed.webp) ![Mobile map](images/mobile-map.webp) ![Mobile warfront](images/mobile-warfront.webp)

Each tab has a phone layout: a bottom tab bar, the map full-screen and details in bottom sheets.

## Themes

Dark and light, eight faction themes (Amarr, Caldari, Gallente, Minmatar, ORE, Sisters of EVE,
Triglavian, EDENCOM), or a custom theme: search for any alliance or corporation and the palette is
taken from its logo. Logged in with EVE, your theme follows you to other devices.

## Alfred

Alfred is a Discord bot on the same data. Ask about a pilot, system, route or item and it answers
with a colour-coded brief: threat level, combat record, preferred ships, recent kills.

Questions and feedback: the [zKillMap Discord](https://discord.gg/2tXfA5QqAp).
