// Follow zKillMap's live kill stream from Node 18+ (no dependencies).
//   node live-kills.mjs                      every kill
//   node live-kills.mjs "filters_isk=1b-1000b&filters_space=ns"
// Reconnects on its own and resumes from the last event it saw.

const UA = 'my-eve-tool/1.0 (you@example.com)';   // name your tool and a contact
const query = process.argv[2] || '';
let lastId = null;

async function follow() {
  const url = `https://live.zkillmap.com/sse${query ? `?${query}` : ''}`;
  const headers = { Accept: 'text/event-stream', 'User-Agent': UA };
  if (lastId) headers['Last-Event-ID'] = lastId;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`stream: HTTP ${res.status}`);

  const decoder = new TextDecoder();
  let buf = '';
  for await (const chunk of res.body) {
    buf += decoder.decode(chunk, { stream: true });
    let end;
    while ((end = buf.indexOf('\n\n')) >= 0) {
      const block = buf.slice(0, end); buf = buf.slice(end + 2);
      const ev = { event: 'message', data: '' };
      for (const line of block.split('\n')) {
        if (line.startsWith(':')) continue;               // keep-alive comment
        const i = line.indexOf(':'); const k = line.slice(0, i); const v = line.slice(i + 1).trimStart();
        if (k === 'id') ev.id = v; else if (k === 'event') ev.event = v; else if (k === 'data') ev.data += v;
      }
      if (ev.id) lastId = ev.id;
      if (ev.event === 'kill') show(JSON.parse(ev.data));
    }
  }
}

function show(k) {
  const isk = k.total_value ?? k.zkb_data?.totalValue ?? 0;
  const v = k.victim || {};
  const fb = (k.attackers || []).find((a) => a.final_blow) || {};
  const where = `${k.solar_system_name} (${k.region_name})`;
  console.log(`${(isk / 1e6).toFixed(1).padStart(9)}M  ${v.ship_type_name} (${v.character_name || 'structure'}) `
    + `killed by ${fb.character_name || fb.ship_type_name || 'NPC'} in ${where}`);
}

for (;;) {
  try { await follow(); } catch (err) { console.error(err.message); }
  await new Promise((r) => setTimeout(r, 3000));
}
