# Dev log

## 2026-12-05

Built the first BayPass milestone in this workspace.

The runner did not have `baypass-scaffold.zip` on disk (`/agent/uploads` was absent). The file reader also rejects every `.zip` path before checking whether the file exists, so the scaffold could not be unpacked. The Node modules follow the layout and routes named in the task (health, quota, search, global search, hot list, answers, recommendations, LLM chat, Zhida SSE, OAuth, static) and add the plan pipeline on top. No npm packages were added. No deploy and no hackathon submission were done.

Shipped:

- `POST /api/plan` as SSE: decompose, parallel official global search (host whitelist, last 18 months) and Zhihu search, synthesize, then drop any claim whose URL was not retrieved.
- Product page at `/` with zh-Hans, zh-Hant, and English, source cards, conflict and freshness badges, and a sample banner when keys are missing.
- Debug console kept at `/debug.html`.
- Follow-up `POST /api/ask` (retrieved context first; one Zhida call only when asked), `GET /api/hot-bay` (10 minute cache, 100 live calls a day), and `GET /api/questions`.
- OAuth routes stay disabled until `ZHIHU_APP_ID` and `ZHIHU_APP_KEY` are both set.
- Ten sample matters in `src/fixtures.js`. `npm test` covers validation, those fixtures, mock SSE, and auth failure.
- Skill 0.8.0 HTTP references copied under `docs/official/skill-0.8.0/` from the official skill zip. CLI installer scripts were not vendored.

Live keys are read only from the environment. Empty or placeholder values stay on mocks and do not call the network.

## Submission materials

Wrote `docs/submission-plan.md` for the contest form. Changed the unset `PORT` fallback and the default OAuth callback example from 47821 to 9000 so a Node process matches the AiWorks helper listen contract (`process.env.PORT` with fallback 9000, bind `0.0.0.0`). The process still honours an explicit `PORT`. `readDotEnv` loads a sibling `.env` into a plain object only when the server is started as the main process; values are not logged. Runtime source reads `process.env.PORT` (fallback 9000) and does not read other process environment keys, so Zhihu and model keys come from the file, not from `-e` flags. The Dockerfile no longer copies `docs/` (not needed at runtime) and exposes 9000. Added `public/icon.svg`. No npm packages were added. No contest publish and no AiWorks upload were performed.

## Public demo (2026-12-05)

Deployed a Cloudflare Worker named `baypass` so the contest can use a stable public HTTPS 作品链接. The app runs in labeled sample mode (`/api/health` reports zhihu=mock, llm=mock, oauth=false). Homepage, static files, and mock `POST /api/plan` SSE were checked on both https://baypass.prompt-minder.com and https://baypass.1216564567.workers.dev at 10:56 AM Asia/Shanghai.

The request handler was split into `src/handler.js` so the Node server and the Worker share one implementation without adding npm runtime dependencies. The Worker entry is `deploy/cloudflare/worker.js`. Secrets were not written into files, the zip, git, wrangler.toml, or logs. The Node process still reads keys from a sibling `.env` only; the Worker can later take the same key names as private bindings. `npm test` is 18 passing tests.

Draft 140 was not edited or published. Official AiWorks upload was not performed. Cloudflare Containers were not used because the account needs the Workers Paid plan for that product. Details and parent next steps are in `docs/deploy-public-demo.md`.

