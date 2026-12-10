// Page back through the last 30 days of kills with a filter (Node 18+, or paste into a browser
// console: /v1 allows any origin).
//   node kills-page.mjs 1354830081    an alliance's kills and losses, newest first

const UA = 'my-eve-tool/1.0 (you@example.com)';   // name your tool and a contact
const alliance = process.argv[2] || '1354830081';
const API = 'https://api.zkillmap.com/v1';

async function get(path) {
  for (;;) {
    const res = await fetch(`${API}${path}`, { headers: { 'User-Agent': UA } });
    if (res.status === 429) {                                       // rate limited: wait as told
      await new Promise((r) => setTimeout(r, (Number(res.headers.get('retry-after')) || 5) * 1000));
      continue;
    }
    const body = await res.json();
    if (!res.ok) throw new Error(`${res.status}: ${body.error}`);
    return body;
  }
}

let cursor = '';
let total = 0;
for (let page = 0; page < 3; page++) {                              // three pages of 100
  const { data, meta } = await get(`/kills?alliance_id=${alliance}&limit=100${cursor && `&cursor=${cursor}`}`);
  for (const k of data) {
    const lost = k.victim?.alliance_id === Number(alliance);
    console.log(`${k.killmail_time}  ${lost ? 'LOSS' : 'kill'}  ${k.victim?.ship_type_name}  ${((k.total_value || 0) / 1e6).toFixed(1)}M`);
  }
  total += data.length;
  if (!meta.next_cursor) break;
  cursor = meta.next_cursor;
}
console.log(`${total} kills`);
