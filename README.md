# SahiNahi

An Indian take on Rotten Tomatoes. Every review is one of two words: **Sahi** (सही, fresh) or **Nahi** (नहीं, rotten). A title's score is the percentage of its reviews that say Sahi, shown separately for critics and audiences.

**Live:** https://sahi-nahi.vercel.app

## What it does

| Acceptance check | Where |
|---|---|
| Lists the seeded titles | 22 real titles: 16 films and 6 OTT series across Hindi, Tamil, Telugu, Malayalam, Kannada, Bengali and Marathi (`/browse`) |
| Title pages show details and both Sahi percentages | `/title/<slug>`: poster, language, release date, director, cast, genre, runtime or platform and seasons, Critic Sahi%, Audience Sahi% |
| Users can rate and the audience score updates | Sign up with a username and password, pick Sahi or Nahi, add an optional 280-character review. The audience score and review list update on submit. One rating per account per title; rating again replaces it |
| Search and filters work | Free-text search over title, cast, director and synopsis; filters for language, genre, film or series, Certified Sahi only; sort by trending, newest, critic or audience score |
| Badge only on qualifying titles | **Certified Sahi** needs 8+ critic reviews at 75%+ Sahi and 20+ audience ratings at 70%+ Sahi. Recomputed on every request, so audiences can take it away |
| Mobile and desktop | Layouts checked at 390 px (phone emulation) and 1440 px with no horizontal overflow |

The homepage opens on a spotlight carousel of the five most-watched titles, then a Top 10 (seeded popularity plus rating activity in the last 7 days), new releases, language tiles written in each language's own script, the Certified Sahi shelf, a "Critics vs Janta" panel for the titles where the two scores split most, and shelves for South Indian films and OTT series.

Critic scores sit on the **Sahi-meter** (a fresh or wilted marigold); audience scores sit on the **Janta-meter** (a full or spilled glass of cutting chai).

## Data: what is real and what is sample

- **Real:** titles, release or premiere dates, directors, cast, languages, platforms and season counts. Each was checked against the title's English Wikipedia article on 2026-12-08.
- **Sample:** critic reviews come from fictional outlets, and each title starts with a sample audience tally so a new deploy has scores. Both are labelled as sample data in the UI and on `/about`.
- **Live:** every rating from a signed-in user is stored and added on top of the sample tally right away.
- **Images:** posters and title cards come from each title's Wikipedia article (non-free images, shown to identify the title being reviewed). Cast photos come from Wikimedia Commons under free licenses, credited on `/credits` and under each photo. Native-script titles come from Wikidata labels. The images are not stored in this repo: `npm run fetch-media` downloads them into `public/media` (one request at a time), and the site falls back to drawn poster art for any that are missing.

## Stack

Next.js 16 (App Router, server components, server actions; forms and filters work without client JavaScript; the only client code is the carousel and rail arrows and an image fallback), Postgres via `pg` (Neon in production), PGlite in-process when `DATABASE_URL` is unset so local runs need no database server. Passwords use scrypt; sessions are random tokens stored hashed with a 30-day expiry. Fonts, all from the Indian Type Foundry: Rozha One (titles), Teko (scores and marquee lettering), Hind (text).

```
app/            routes: /, /browse, /title/[slug], /login, /signup, /me, /about
components/     Poster (image frames + drawn fallback), Marks (marigold and chai marks, meters, certificate), TitleCard, Rail, Scroller
lib/media.mjs   posters, native titles, cast photos and credits per title
scripts/        e2e.mjs (HTTP checks), fetch-media.mjs (downloads images)
lib/seed.mjs    the 22-title catalogue and sample critic data
lib/db.mjs      Postgres or PGlite adapter, schema, idempotent seed
lib/data.mjs    queries: scores, search, filters, ratings
lib/scores.mjs  Sahi% and the Certified Sahi rule
lib/auth.mjs    accounts and sessions
```

## Run it

```bash
npm install
npm run fetch-media  # optional: posters and cast photos into public/media
npm run dev          # http://localhost:3000, embedded PGlite, seeds itself on first request
npm test             # 8 tests: seed, score math, badge rule, accounts, rating upserts, search and filters
npm run build && npm start
npm run e2e -- http://localhost:3000   # drives signup, rating, re-rating, removal, logout and login over HTTP
```

To use Postgres, set `DATABASE_URL`. The schema and seed run automatically on the first request.

## Deploy

On Vercel with a Neon Postgres database attached (`DATABASE_URL`). Run `npm run fetch-media` before `vercel deploy` so the images ship with the build. No other environment variables are needed.

## License

MIT
