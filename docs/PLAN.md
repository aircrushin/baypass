# Plan

双城通 BayPass is a first-person helper for one cross-border matter in Hong Kong, Shenzhen, Guangdong, or Macao. The first milestone is a sourced roadmap, not an account system.

## Flow

1. The person picks an identity and writes the matter in simplified Chinese, traditional Chinese, or English.
2. `POST /api/plan` asks the model for 3–6 sub-questions and keywords.
3. Those questions run in parallel against Zhihu search and global search. Global search is filtered to the official host list and `publish_time` within 18 months.
4. The model drafts steps, materials, cost, time, and conflicts, citing only URLs from that search.
5. The server drops any claim whose URL is missing, not http(s), or not in the retrieved set.
6. The browser renders the roadmap, source cards, conflict badges, and freshness.

## Modes

- No usable `ZHIHU_ACCESS_SECRET` and no usable `LLM_API_KEY`: a labeled sample roadmap from `src/fixtures.js`. Fees and document lists are not invented.
- Zhihu key only: sources are shown, steps are not written by a model.
- Model key only: the app refuses to invent a roadmap without retrieval.
- Both keys: live search and synthesis.
- Auth failure and quota exhaustion stop the stream with an error. Empty search returns an empty roadmap and a plain message.

## Out of scope for this slice

No database. Saved lists stay in `localStorage`. OAuth is wired and disabled until an app id and key exist. The app does not submit a hackathon entry and does not deploy itself.
