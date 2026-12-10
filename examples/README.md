# Examples

Small, dependency-free clients for the [zKillMap API](../docs/API.md). Copy them freely (MIT).

| File | What it does |
|---|---|
| `live-kills.mjs` | Follows the live kill stream with filters, reconnecting and resuming from the last event |
| `kills-page.mjs` | Pages back through 30 days of kills for an alliance, waiting out a `429` |
| `sov-timers.sh` | Lists the next 24 hours of sovereignty timers with curl and jq |

Node 18 or newer for the `.mjs` files. Put your tool's name and a contact in the User-Agent.
