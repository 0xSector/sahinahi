// @purpose Core tests for SahiNahi on an embedded PGlite database: seed counts, score math,
// Certified Sahi rule, rating upsert moving the audience score, search and filters, accounts.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';

delete process.env.DATABASE_URL;
const { TITLES, criticRows } = await import('../lib/seed.mjs');
const { sahiPct, isCertified, CERT } = await import('../lib/scores.mjs');
const data = await import('../lib/data.mjs');
const auth = await import('../lib/auth.mjs');

before(async () => { await data.allTitles(); });

test('seed: 22 titles, every language covered, films and series', async () => {
  const all = await data.allTitles();
  assert.equal(all.length, TITLES.length);
  assert.ok(all.length >= 20);
  for (const lang of data.LANGUAGES) assert.ok(all.some((t) => t.language === lang), `missing ${lang}`);
  assert.ok(all.some((t) => t.kind === 'series'));
  assert.ok(all.some((t) => t.kind === 'film'));
  for (const t of all) {
    assert.ok(t.cast.length >= 1 && t.director && t.releaseDate && t.genres.length, t.slug);
    assert.ok(t.criticPct !== null && t.audiencePct !== null, `${t.slug} lacks a score`);
  }
});

test('seed: critic rows match each title tally exactly, outlets unique per title', () => {
  for (const t of TITLES) {
    const rows = criticRows(t);
    assert.equal(rows.filter((r) => r.verdict === 'sahi').length, t.critic[0], t.slug);
    assert.equal(rows.filter((r) => r.verdict === 'nahi').length, t.critic[1], t.slug);
    assert.equal(new Set(rows.map((r) => r.outlet)).size, rows.length, t.slug);
    assert.equal(new Set(rows.map((r) => r.quote)).size, rows.length, `${t.slug} repeats a quote`);
    assert.ok(rows.every((r) => r.quote), `${t.slug} has an empty quote`);
  }
});

test('scores: percent and certification thresholds', () => {
  assert.equal(sahiPct(3, 4), 75);
  assert.equal(sahiPct(0, 0), null);
  const ok = { criticSahi: 6, criticTotal: CERT.minCriticReviews, audSahi: 70, audTotal: 100 };
  assert.equal(isCertified(ok), true);
  assert.equal(isCertified({ ...ok, criticTotal: CERT.minCriticReviews - 1, criticSahi: 6 }), false);
  assert.equal(isCertified({ ...ok, audSahi: 69 }), false);
  assert.equal(isCertified({ ...ok, criticSahi: 5 }), false);
});

test('badge: only qualifying titles carry Certified Sahi', async () => {
  const all = await data.allTitles();
  const cert = all.filter((t) => t.certified);
  assert.ok(cert.length > 0 && cert.length < all.length);
  for (const t of all) {
    const expect = t.criticTotal >= CERT.minCriticReviews && t.criticPct >= CERT.minCriticPct &&
      t.audTotal >= CERT.minAudienceRatings && t.audiencePct >= CERT.minAudiencePct;
    assert.equal(t.certified, expect, t.slug);
  }
  assert.equal(all.find((t) => t.slug === 'adipurush').certified, false);
  assert.equal(all.find((t) => t.slug === 'rrr').certified, true);
});

test('accounts: sign up, duplicate refused, log in, bad password refused, session lookup', async () => {
  const s = await auth.signUp('Test_User', 'longenough1');
  assert.ok(s.token && s.userId);
  assert.equal((await auth.signUp('test_user', 'longenough1')).error, 'That username is taken.');
  assert.ok((await auth.signUp('x', 'longenough1')).error);
  assert.ok((await auth.signUp('shortpw', 'abc')).error);
  const l = await auth.logIn('test_user', 'longenough1');
  assert.equal(l.userId, s.userId);
  assert.ok((await auth.logIn('test_user', 'wrongpass1')).error);
  assert.equal((await auth.userForToken(l.token)).username, 'test_user');
  await auth.endSession(l.token);
  assert.equal(await auth.userForToken(l.token), null);
});

test('rating: audience score moves, re-rating replaces, removal restores', async () => {
  const u = await auth.signUp('rater_one', 'longenough1');
  const before = await data.getTitle('heeramandi');
  const afterSahi = await data.rateTitle({ slug: 'heeramandi', userId: u.userId, verdict: 'sahi', body: 'Gorgeous.' });
  assert.equal(afterSahi.audTotal, before.audTotal + 1);
  assert.equal(afterSahi.audSahi, before.audSahi + 1);
  const afterNahi = await data.rateTitle({ slug: 'heeramandi', userId: u.userId, verdict: 'nahi', body: 'Too long.' });
  assert.equal(afterNahi.audTotal, before.audTotal + 1);
  assert.equal(afterNahi.audSahi, before.audSahi);
  assert.equal((await data.myReview(before.id, u.userId)).body, 'Too long.');
  const revs = await data.audienceReviews(before.id);
  assert.equal(revs[0].username, 'rater_one');
  const restored = await data.removeRating({ slug: 'heeramandi', userId: u.userId });
  assert.equal(restored.audTotal, before.audTotal);
  await assert.rejects(() => data.rateTitle({ slug: 'heeramandi', userId: u.userId, verdict: 'maybe' }));
});

test('rating can flip the badge: enough Nahi votes take Certified Sahi away', async () => {
  const t0 = await data.getTitle('aparajito');
  assert.equal(t0.certified, true);
  let t = t0;
  for (let i = 0; t.certified && i < 30; i++) {
    const u = await auth.signUp(`flip_${i}`, 'longenough1');
    t = await data.rateTitle({ slug: 'aparajito', userId: u.userId, verdict: 'nahi' });
  }
  assert.equal(t.certified, false);
  assert.ok(t.audiencePct < CERT.minAudiencePct);
});

test('search and filters', async () => {
  assert.deepEqual((await data.searchTitles({ q: 'rajinikanth' })).map((t) => t.slug), ['jailer']);
  assert.deepEqual((await data.searchTitles({ q: 'RRR' })).map((t) => t.slug), ['rrr']);
  const tamil = await data.searchTitles({ language: 'Tamil' });
  assert.ok(tamil.length >= 3 && tamil.every((t) => t.language === 'Tamil'));
  const telugu = await data.searchTitles({ language: 'Telugu' });
  assert.ok(telugu.some((t) => t.slug === 'adipurush'), 'also_languages counts');
  const horror = await data.searchTitles({ genre: 'Horror' });
  assert.deepEqual(horror.map((t) => t.slug), ['stree-2']);
  const series = await data.searchTitles({ kind: 'series', language: 'Hindi' });
  assert.ok(series.length >= 3 && series.every((t) => t.kind === 'series'));
  const cert = await data.searchTitles({ certified: true });
  assert.ok(cert.every((t) => t.certified));
  const newest = await data.searchTitles({ sort: 'newest' });
  assert.ok(newest[0].releaseDate >= newest.at(-1).releaseDate);
  assert.equal((await data.searchTitles({ q: '%' })).length, 0);
  assert.equal((await data.searchTitles({ q: 'zzzz-nothing' })).length, 0);
});
