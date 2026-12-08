// @purpose End-to-end check against a running SahiNahi (local or deployed), driving the same
// no-JavaScript form posts a browser makes: pages load, search and filters, sign up, rate,
// audience score moves, re-rate, log out, log in. Usage: node scripts/e2e.mjs [baseUrl]
import assert from 'node:assert/strict';

const BASE = (process.argv[2] || process.env.BASE_URL || 'http://localhost:3477').replace(/\/$/, '');
const jar = new Map();
const cookieHeader = () => [...jar].map(([k, v]) => `${k}=${v}`).join('; ');
function keepCookies(res) {
  for (const c of res.headers.getSetCookie?.() || []) {
    const [pair, ...attrs] = c.split(';');
    const [k, v] = pair.split('=');
    if (attrs.some((a) => /max-age=0|expires=thu, 01 jan 1970/i.test(a.trim())) || v === '') jar.delete(k.trim());
    else jar.set(k.trim(), v);
  }
}
async function get(path) {
  const res = await fetch(BASE + path, { headers: { cookie: cookieHeader() }, redirect: 'manual' });
  keepCookies(res);
  return { status: res.status, html: (await res.text()).replace(/<!-- -->/g, ''), location: res.headers.get('location') };
}
// Submit the server-action form whose markup contains `marker`, the way a browser without JS would.
async function submit(path, fields, marker) {
  const page = await get(path);
  const form = [...page.html.matchAll(/<form[^>]*>([\s\S]*?)<\/form>/g)].map((m) => m[1])
    .find((f) => f.includes('$ACTION') && f.includes(marker));
  assert.ok(form, `no action form with ${marker} on ${path}`);
  const fd = new FormData();
  for (const m of form.matchAll(/<input[^>]*type="hidden"[^>]*>/g)) {
    const name = /name="([^"]+)"/.exec(m[0])?.[1];
    const value = /value="([^"]*)"/.exec(m[0])?.[1] ?? '';
    if (name) fd.append(name, value.replace(/&amp;/g, '&'));
  }
  for (const [k, v] of Object.entries(fields)) fd.set(k, v);
  const res = await fetch(BASE + path, { method: 'POST', body: fd, headers: { cookie: cookieHeader() }, redirect: 'manual' });
  keepCookies(res);
  return { status: res.status, location: res.headers.get('location') };
}
const audience = (html) => {
  const m = /data-score="audience" data-pct="(\d+)" data-count="(\d+)"/.exec(html);
  assert.ok(m, 'audience score cell not found');
  return { pct: Number(m[1]), count: Number(m[2]) };
};
const step = (name) => console.log(`ok  ${name}`);

const home = await get('/');
assert.equal(home.status, 200);
assert.match(home.html, /Top 10 in India/);
assert.match(home.html, /New releases/);
step('homepage renders trending and new releases');

const browse = await get('/browse');
const cards = (browse.html.match(/<article class="card"/g) || []).length;
assert.ok(cards >= 20, `expected 20+ seeded titles, saw ${cards}`);
step(`browse lists ${cards} seeded titles`);

const s1 = await get('/browse?q=kamal%20haasan');
assert.match(s1.html, /Vikram/); assert.match(s1.html, /Kalki 2898 AD/); assert.doesNotMatch(s1.html, /Laapataa/);
const s2 = await get('/browse?language=Malayalam&kind=series');
assert.match(s2.html, /Kerala Crime Files/); assert.doesNotMatch(s2.html, /Manjummel/);
const s3 = await get('/browse?genre=Horror');
assert.match(s3.html, /Stree 2/); assert.equal((s3.html.match(/<article class="card"/g) || []).length, 1);
const s4 = await get('/browse?certified=1');
assert.doesNotMatch(s4.html, /Adipurush/); assert.match(s4.html, /RRR/);
step('search by cast, language + type filter, genre filter, certified filter');

const rrr = await get('/title/rrr');
assert.match(rrr.html, /Sahi-meter/); assert.match(rrr.html, /Janta-meter/);
assert.match(rrr.html, /S\. S\. Rajamouli/); assert.match(rrr.html, /25 March 2022/);
assert.match(rrr.html, /data-certified="yes"/);
const adi = await get('/title/adipurush');
assert.match(adi.html, /data-certified="no"/);
assert.match(adi.html, /Not Certified Sahi/);
step('title page shows facts, both scores; badge on RRR, absent on Adipurush');

const nf = await get('/title/does-not-exist');
assert.equal(nf.status, 404); assert.match(nf.html, /Picture abhi baaki hai, mere dost/);
assert.match((await get('/title/scam-1992')).html, /Paisa vasool[\s\S]*Kadak chai/);
assert.doesNotMatch((await get('/title/adipurush')).html, /Paisa vasool|Kadak chai/);
step('404 line; Paisa vasool + Kadak chai only at 90%+');

const gate = await get('/title/maharaja');
assert.match(gate.html, /Log in to rate/);
step('rating requires an account');

const user = `e2e_${Date.now().toString(36)}`;
const su = await submit('/signup', { username: user, password: 'sahi-nahi-123', next: '/title/maharaja' }, 'name="username"');
assert.equal(su.status, 303, `signup status ${su.status}`);
assert.ok(jar.size > 0, 'session cookie set');
step(`signed up as ${user}`);

const before = audience((await get('/title/maharaja')).html);
const r1 = await submit('/title/maharaja', { slug: 'maharaja', verdict: 'sahi', body: 'e2e check: sahi' }, 'name="verdict"');
assert.equal(r1.status, 303);
const page1 = (await get('/title/maharaja')).html;
const after1 = audience(page1);
assert.equal(after1.count, before.count + 1, 'audience count +1');
assert.match(page1, new RegExp(`@${user}`));
assert.match(page1, /e2e check: sahi/);
step(`rated Sahi: audience ${before.pct}% of ${before.count} -> ${after1.pct}% of ${after1.count}`);
const ticket = (await get('/title/maharaja?rated=sahi')).html;
assert.match(ticket, /SahiNahi Talkies/); assert.match(ticket, /wa\.me\/\?text=/); assert.match(ticket, /Seeti maar/);
step('ticket stub, WhatsApp share and seeti button shown after rating');

const r2 = await submit('/title/maharaja', { slug: 'maharaja', verdict: 'nahi', body: 'e2e check: changed my mind' }, 'name="verdict"');
assert.equal(r2.status, 303);
const after2 = audience((await get('/title/maharaja')).html);
assert.equal(after2.count, after1.count, 're-rating does not add a second vote');
assert.ok(after2.pct <= after1.pct);
step(`re-rated Nahi: ${after2.pct}% of ${after2.count} (one vote per account)`);

const rm = await submit('/title/maharaja', {}, 'Remove my rating');
assert.equal(rm.status, 303);
const after3 = audience((await get('/title/maharaja')).html);
assert.equal(after3.count, before.count);
step('removed rating: count back to start');

const me = await get('/me');
assert.equal(me.status, 200);
const lo = await submit('/me', {}, 'Log out');
assert.equal(lo.status, 303);
assert.equal((await get('/me')).status, 307);
step('logged out; /me redirects to login');

const li = await submit('/login', { username: user, password: 'sahi-nahi-123', next: '/me' }, 'name="username"');
assert.equal(li.status, 303);
assert.match((await get('/me')).html, new RegExp(`@${user}`));
const bad = await submit('/login', { username: user, password: 'wrong-password', next: '/' }, 'name="username"');
assert.match(bad.location || '', /error=/);
step('logged back in; wrong password refused');

console.log(`\nall e2e checks passed against ${BASE}`);

