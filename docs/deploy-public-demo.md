# Public demo URL for Zhihu Hackathon S3

The contest draft (project 140) was not edited and was not published.

## Live URL

Use this as the S3 作品链接:

https://baypass.prompt-minder.com

Same app, fallback host:

https://baypass.1216564567.workers.dev

Checked on 5 Dec 2026 at 10:56 AM Asia/Shanghai:

- `GET /` returns the 双城通 BayPass page (HTTPS, HTTP 200).
- `GET /api/health` returns `zhihu: "mock"`, `llm: "mock"`, `oauth: false`.
- `POST /api/plan` returns `text/event-stream` and a complete mock roadmap with a degraded/sample message. Wall time was about 70–100 ms in these checks.

The demo is running in labeled sample mode. No Access Secret, App Key, or LLM key was deployed.

OAuth is off. When the parent later enables it, the callback must match the chosen public URL exactly, including scheme, host, and path:

`https://baypass.prompt-minder.com/oauth/zhihu/callback`

If the 作品链接 is the workers.dev host instead, the callback must be `https://baypass.1216564567.workers.dev/oauth/zhihu/callback`. Pick one pair and keep them identical. The contest draft still has `http://127.0.0.1` as the callback; change that only when the parent edits the draft, and do not publish until the other required fields (cover, plan text, source zip) are also ready.

## Why this host

The app is a long-running Node HTTP server with SSE. From this box, the path that could actually be completed was a new Cloudflare Worker named `baypass`, with a fetch adapter over the existing handler. The account already had a `workers.dev` subdomain (`1216564567`) and an active zone for `prompt-minder.com`. A new unused hostname `baypass.prompt-minder.com` was attached; existing hostnames were not changed.

`lucids.top` is on this Cloudflare account but the zone status is still `pending`, so it was not used as the submission URL. After that zone becomes active, the parent can attach `baypass.lucids.top` to the same Worker if they want a lucids.top address.

Not used, and why:

- Cloudflare Containers can run the Dockerfile as a long-lived process and could later mount a private `.env` file, but this account is not on the Workers Paid plan. The Containers API returned that a paid plan is required.
- Vercel is a poor default for this SSE server unless Fluid/long `maxDuration` is verified. It was not used.
- Official Zhihu AiWorks still needs the helper 1.2.2 remaining pack (`scf_bootstrap`, `cloudbaserc.json`, event bridge, settle), plus 实名 and the uploader in a browser. No upload was performed.
- A temporary localhost tunnel is not an acceptable 作品链接.

## Platform limits (honest)

This is a Cloudflare Worker, not a container. Sample mode is fast and was verified end-to-end.

Live Zhihu search plus an LLM will make outbound `fetch()` calls from the Worker and keep an SSE stream open longer. Workers have a CPU-time budget and a wall-clock/subrequest budget that vary by plan. This account is on the Free Website plan, not Workers Paid. A long live generation can be cut off. If that happens, the parent options are: upgrade to Workers Paid and/or move the Node server to Cloudflare Containers, or use another host that can run `node src/server.js` for minutes at a time.

Workers have no filesystem, so a mounted `.env` file is not available here. The hook for turning on live keys is private Worker secrets, described below. The Node entry (`node src/server.js`) still reads only a sibling `.env` for those keys, plus `process.env.PORT`.

## Secret hook (parent only; do not paste values into chat, git, or the zip)

After the parent has the keys, inject them as Worker secrets for script `baypass`. Do not put them in `wrangler.toml`, `[vars]`, `.env` in git, or the AiWorks zip.

```bash
cd /workspace/zhihu-hackathon
npx wrangler secret put ZHIHU_ACCESS_SECRET --name baypass
npx wrangler secret put LLM_API_KEY --name baypass
npx wrangler secret put LLM_BASE_URL --name baypass
npx wrangler secret put LLM_MODEL --name baypass
npx wrangler secret put ZHIHU_APP_ID --name baypass
npx wrangler secret put ZHIHU_APP_KEY --name baypass
npx wrangler secret put ZHIHU_OAUTH_REDIRECT_URI --name baypass
```

For `ZHIHU_OAUTH_REDIRECT_URI`, use exactly `https://baypass.prompt-minder.com/oauth/zhihu/callback`. Register that same value on the Zhihu open platform app, and later in the contest draft.

The Worker reads those bindings through `createHandler({ env })`. It does not read secret keys from `process.env`. Empty or unset bindings keep labeled sample mode. After secrets are set, check `GET https://baypass.prompt-minder.com/api/health` — `zhihu` / `llm` should become `"live"` when the corresponding key is present and accepted by `isUsableSecret`. Do not print the secret values.

On a container or AiWorks Node process, keep using a privately mounted `.env` instead. `PORT` may still come from the process environment; other keys do not.

## Files added or changed for this deploy

- `src/handler.js` — request handler with no `node:http` / `node:fs` imports, so the Worker and the Node server share one implementation.
- `src/dotenv.js` — `.env` parser, used only by the Node entry and tests.
- `src/server.js` — thin Node wrapper: `createApp()`, bind `0.0.0.0`, read sibling `.env`.
- `src/config.js` — `readDotEnv` moved out; `process.env.PORT` is read only when `process` exists.
- `deploy/cloudflare/worker.js`, `http-shim.js`, `public-assets.js` — Worker entry, Fetch adapter, embedded `public/` files.
- `scripts/generate-public-assets.js` — regenerate `public-assets.js` after frontend changes, then redeploy the Worker.
- `wrangler.toml` — Worker name and entry. No secret values.
- `test/adapter.test.js` — Fetch-adapter tests.
- This document.

Redeploy after source or `public/` changes: regenerate assets if needed, bundle `deploy/cloudflare/worker.js` to a single ESM file, and upload Worker script `baypass` (or `npx wrangler deploy` after a Cloudflare login). `npm test` must stay green. Do not commit `.env` or `.dev.vars`.

## AiWorks zip

`/workspace/zhihu-hackathon-dist/baypass-aiworks-source.zip` was refreshed so it includes the split Node sources (`src/handler.js`, `src/dotenv.js`). It still has not been uploaded. It is still not a final helper archive: no `scf_bootstrap`, `cloudbaserc.json`, event-tracking injection, or `settle.agent.json`. Those need a later official helper run in the browser, after login and 实名.
