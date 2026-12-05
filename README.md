# 双城通 BayPass

A small bilingual tool for one Greater Bay Area matter: pick who you are, describe the errand, and get a roadmap whose sentences each cite a page from an official site or Zhihu.

It calls the Zhihu Open Platform (search, global search, hot list, question discovery, Zhida) and an OpenAI-compatible model. With no keys, it stays on built-in samples and says so.

## Run

```bash
node src/server.js
```

Open http://127.0.0.1:9000 . The API console is at http://127.0.0.1:9000/debug.html .

```bash
npm test
node scripts/smoke.js
```

There are no npm dependencies. Node 20 or newer is enough.

## Public demo

A labeled sample-mode demo is at [https://baypass.prompt-minder.com](https://baypass.prompt-minder.com) (fallback: [https://baypass.1216564567.workers.dev](https://baypass.1216564567.workers.dev)). How it was deployed, platform limits, the OAuth callback, and how to inject keys later are in `docs/deploy-public-demo.md`.

## Keys

```bash
cp .env.example .env
```

Fill `ZHIHU_ACCESS_SECRET` from the [Zhihu developer console](https://developer.zhihu.com/profile). Fill `LLM_API_KEY`, `LLM_BASE_URL`, and `LLM_MODEL` for any OpenAI-compatible chat endpoint. Leave them empty to keep mock mode. Do not commit `.env`. When started as the main process, the server reads `.env` itself. `PORT` can also be set in the process environment (the unset fallback is 9000). Other keys are not read from the process environment, so a container needs the file mounted rather than only `-e` flags.

OAuth routes exist and stay off until both `ZHIHU_APP_ID` and `ZHIHU_APP_KEY` are set. The callback must match `ZHIHU_OAUTH_REDIRECT_URI` exactly. The public Cloudflare Worker has no filesystem, so live keys there are private Worker secrets passed into `createHandler({ env })`, not `process.env` and not a committed file. See `docs/deploy-public-demo.md`.

Saved matter lists stay in the browser (`localStorage`). There is no database.

## What a roadmap is

`POST /api/plan` streams server-sent events. The model splits the matter into 3–6 questions, the server searches Zhihu and official domains from the last 18 months, then the model drafts steps. The server drops any sentence whose URL was not in that search. Conflict and freshness badges are computed from the sources that remain.

Official search is limited to hosts such as `gov.hk`, `immd.gov.hk`, `gd.gov.cn`, `sz.gov.cn`, `gov.mo`, `hkma.gov.hk`, and the related desks listed in `src/config.js`. The app does not scrape.

API notes copied from Zhihu Skill 0.8.0 are in `docs/official/skill-0.8.0/`.
