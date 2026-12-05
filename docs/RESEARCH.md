# Research notes

API behavior follows Zhihu Open Platform Skill 0.8.0, vendored under `docs/official/skill-0.8.0/references/http-api.md`.

- Zhihu search: `GET /api/v1/content/zhihu_search` with `Query` and `Count` (max 10).
- Global search: `GET /api/v1/content/global_search`. `Filter` uses `host=="..."` and `publish_time>=<unix seconds>`. `host=="zhihu.com"` is not supported; Zhihu content uses Zhihu search.
- Hot list: `GET /api/v1/content/hot_list`.
- Question recommendations and answer summaries share the `question_discovery` quota.
- Zhida: `POST /v1/chat/completions` with `stream: true`. This app uses it only for an explicit deep follow-up.
- Quota read: `GET /api/v1/quota`. It does not spend business quota.
- Auth is `Authorization: Bearer <access secret>` plus `X-Request-Timestamp` in seconds. Codes `20001` and `30001` are auth failure and rate or quota limit.
- OAuth, when enabled, uses `https://openapi.zhihu.com/authorize` and `POST https://openapi.zhihu.com/access_token`. The app key stays on the server.

The official host list for this product is in `src/config.js`. Sample links were checked against public pages such as GovHK, the Immigration Department service index, HKMA account opening, the Inland Revenue salaries-tax note, the Transport Department first-registration page, gd.gov.cn, gdzwfw.gov.cn, DSI, DSAT, and nia.gov.cn. `www.sz.gov.cn` is included as the Shenzhen government entrance; this environment’s TLS probe to that host failed, and the sample still links to the public HTTPS URL.

The attached scaffold zip was not on the runner filesystem, so these notes were taken from Skill 0.8.0 and the milestone description rather than from a pre-existing `docs/RESEARCH.md`.
