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

The homepage carries a trending chart (seeded popularity plus rating activity in the last 7 days), new releases, language shelves and the Certified Sahi shelf.

## Data: what is real and what is sample

- **Real:** titles, release or premiere dates, directors, cast, languages, platforms and season counts. Each was checked against the title's English Wikipedia article on 2026-12-08.
- **Sample:** critic reviews come from fictional outlets, and each title starts with a sample audience tally so a new deploy has scores. Both are labelled as sample data in the UI and on `/about`.
- **Live:** every rating from a signed-in user is stored and added on top of the sample tally right away.
- **Posters:** drawn in code (SVG) per title; no studio artwork is used.

## Stack

Next.js 16 (App Router, server components, server actions; the forms work without client JavaScript), Postgres via `pg` (Neon in production), PGlite in-process when `DATABASE_URL` is unset so local runs need no database server. Passwords use scrypt; sessions are random tokens stored hashed with a 30-day expiry. Fonts: Rozha One and Hind.

```
app/            routes: /, /browse, /title/[slug], /login, /signup, /me, /about
components/     Poster (SVG art), Marks (Sahi / Nahi marks, Certified stamp), TitleCard
lib/seed.mjs    the 22-title catalogue and sample critic data
lib/db.mjs      Postgres or PGlite adapter, schema, idempotent seed
lib/data.mjs    queries: scores, search, filters, ratings
lib/scores.mjs  Sahi% and the Certified Sahi rule
lib/auth.mjs    accounts and sessions
```

## Run it

```bash
npm install
npm run dev          # http://localhost:3000, embedded PGlite, seeds itself on first request
npm test             # 8 tests: seed, score math, badge rule, accounts, rating upserts, search and filters
npm run build && npm start
npm run e2e -- http://localhost:3000   # drives signup, rating, re-rating, removal, logout and login over HTTP
```

To use Postgres, set `DATABASE_URL`. The schema and seed run automatically on the first request.

## Deploy

On Vercel with a Neon Postgres database attached (`DATABASE_URL`). No other environment variables are needed.

## License

MIT
