# The Global Strategist MBA

A personal six-month self-MBA study space: Business × Finance × AI × Geopolitics × History.

- `index.html`, `app.js`, `data/` — the site: 26-week roadmap, 12 schools, 8 courses with quizzes and code,
  a library of 173 finance models, flashcards with spaced revision, case studies, daily news, log and tracker.
- `cloudflare/` — the Cloudflare Worker that hosts it: password login, progress saved in D1,
  and an automatic market snapshot every weekday at 4:17 PM IST.

## How the hosting works

The Worker reads the site's files from this repository (`GH_BASE`), so pushing a change here updates the
live site within about five minutes. It creates its D1 tables on first use.

Deploy with Wrangler (needs a Cloudflare API token):

```bash
cd self-mba/cloudflare
npx wrangler d1 create self-mba   # put the returned id in wrangler.toml
npx wrangler deploy
```

The login password is stored only as a salted PBKDF2 hash in D1 (`meta` table, key `pw`); change it on the
site's Account page.

Market data comes from Yahoo Finance chart data and headlines from Google News search; both are
unverified and may be delayed. Course, case and model content was written with Claude and should be
checked against primary sources.
