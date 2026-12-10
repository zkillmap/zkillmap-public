#!/usr/bin/env bash
# Sovereignty timers in the next 24 hours, with curl and jq.
curl -s -A 'my-eve-tool/1.0 (you@example.com)' 'https://api.zkillmap.com/v1/sov/timers?hours=24' |
  jq -r '.data[] | [.start_time, .event_type, .name, .region_name, (.defender.name // "?")] | @tsv'
