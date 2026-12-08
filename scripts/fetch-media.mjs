// @purpose Download every poster, title card and cast photo listed in lib/media.mjs into public/media,
// one request at a time with backoff, so the deployed site serves them itself instead of hotlinking.
// The files are not committed (see .gitignore); run `npm run fetch-media` before a deploy.
import { mkdir, writeFile, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MEDIA, localPath } from '../lib/media-paths.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const UA = 'SahiNahi/1.0 (https://github.com/0xSector/sahinahi; one-time media fetch)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const jobs = [];
for (const [slug, m] of Object.entries(MEDIA)) {
  if (m.poster) jobs.push({ url: m.poster.src, path: localPath(m.poster.src, `posters/${slug}`) });
  for (const [name, c] of Object.entries(m.cast || {})) if (c.photo) jobs.push({ url: c.photo, path: localPath(c.photo, `cast/${name}`) });
}
const unique = [...new Map(jobs.map((j) => [j.path, j])).values()];
let done = 0, skipped = 0, failed = 0;
for (const j of unique) {
  const out = join(ROOT, j.path);
  try { await access(out); skipped++; continue; } catch {}
  let ok = false;
  for (let attempt = 0; attempt < 6 && !ok; attempt++) {
    const res = await fetch(j.url, { headers: { 'User-Agent': UA } }).catch((e) => ({ ok: false, status: String(e) }));
    if (res.ok) {
      await mkdir(dirname(out), { recursive: true });
      await writeFile(out, Buffer.from(await res.arrayBuffer()));
      ok = true; done++;
    } else {
      const wait = res.status === 429 ? 20000 * (attempt + 1) : 3000;
      console.error(`retry ${attempt + 1} ${res.status} ${j.path} (waiting ${wait / 1000}s)`);
      await sleep(wait);
    }
  }
  if (!ok) { failed++; console.error(`FAILED ${j.url}`); }
  await sleep(1500);
}
console.log(`media: ${done} downloaded, ${skipped} already present, ${failed} failed, ${unique.length} total`);
process.exit(failed ? 1 : 0);
