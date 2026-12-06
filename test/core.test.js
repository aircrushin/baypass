import assert from 'node:assert/strict';
import { once } from 'node:events';
import test from 'node:test';
import { createCache, createDailyQuota } from '../src/cache.js';
import { mkdtempSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { hostJurisdiction, isOfficialHost, isUsableSecret, loadConfig, normalizeCorridor, officialFilter, selectOfficialHosts } from '../src/config.js';
import { readDotEnv } from '../src/dotenv.js';
import { UpstreamError } from '../src/errors.js';
import { FIXTURES, localizeFixture } from '../src/fixtures.js';
import { parseJsonLoose } from '../src/llm.js';
import { parseProfileJsonLossless } from '../src/oauth.js';
import { createApp } from '../src/server.js';
import { canonicalUrl, freshnessOf, validateRoadmap } from '../src/validate.js';

const GOV = 'https://www.gov.hk/en/residents/';

async function listen(server) {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  return server.address().port;
}

async function close(server) {
  server.close();
  await once(server, 'close');
}

function events(raw) {
  return raw.split('\n\n').filter(Boolean).map((block) => {
    let event = 'message';
    const data = [];
    for (const line of block.split('\n')) {
      if (line.startsWith('event:')) event = line.slice(6).trim();
      else if (line.startsWith('data:')) data.push(line.slice(5).trim());
    }
    return { event, data: data.length ? JSON.parse(data.join('\n')) : null };
  });
}

test('official hosts include the Greater Bay desks and reject lookalikes', () => {
  for (const host of ['www.gov.hk', 'www.immd.gov.hk', 'www.gd.gov.cn', 'www.sz.gov.cn', 'www.gov.mo', 'www.hkma.gov.hk', 'www.gdzwfw.gov.cn']) {
    assert.equal(isOfficialHost(host), true, host);
  }
  assert.equal(isOfficialHost('gov.hk.evil.com'), false);
  assert.equal(isOfficialHost('evil.com'), false);
  assert.match(officialFilter(['www.gov.hk'], 100), /\(host=="www\.gov\.hk"\) AND publish_time>=100/);
});

test('placeholder secrets stay in mock mode', () => {
  assert.equal(isUsableSecret(''), false);
  assert.equal(isUsableSecret('your_access_secret'), false);
  assert.equal(isUsableSecret('sk-test-placeholder'), false);
  const config = loadConfig({ ZHIHU_ACCESS_SECRET: 'your_access_secret', LLM_API_KEY: '', ZHIHU_APP_ID: '', ZHIHU_APP_KEY: '' });
  assert.equal(config.zhihuLive, false);
  assert.equal(config.llmLive, false);
  assert.equal(config.oauthEnabled, false);
  const ready = loadConfig({ ZHIHU_APP_ID: 'app-1234', ZHIHU_APP_KEY: 'key-12345678' });
  assert.equal(ready.oauthEnabled, true);
});

test('cache dedupes inflight work and expires', async () => {
  let now = 1_000;
  let calls = 0;
  const cache = createCache({ now: () => now });
  const first = cache.remember('k', 50, async () => {
    calls += 1;
    return 'a';
  });
  const second = cache.remember('k', 50, async () => {
    calls += 1;
    return 'b';
  });
  assert.equal(await first, 'a');
  assert.equal(await second, 'a');
  assert.equal(calls, 1);
  now = 2_000;
  assert.equal(await cache.remember('k', 50, async () => 'c'), 'c');
});

test('daily quota resets with the date', () => {
  let now = Date.parse('2026-12-05T00:00:00Z');
  const quota = createDailyQuota(1, { now: () => now });
  assert.equal(quota.tryTake(), true);
  assert.equal(quota.tryTake(), false);
  now = Date.parse('2026-12-06T00:00:00Z');
  assert.equal(quota.tryTake(), true);
});

test('parseJsonLoose reads fenced and trailing-comma JSON', () => {
  assert.deepEqual(parseJsonLoose('```json\n{"a":1,}\n```'), { a: 1 });
  assert.deepEqual(parseJsonLoose('note {"subquestions":[{"question":"q"}]} tail'), {
    subquestions: [{ question: 'q' }],
  });
  assert.throws(() => parseJsonLoose('no json here'), UpstreamError);
});

test('freshness uses an 18 month window', () => {
  const now = Date.parse('2026-12-05T00:00:00Z');
  assert.equal(freshnessOf(null, now), 'unknown');
  assert.equal(freshnessOf(Math.floor(Date.parse('2026-06-01T00:00:00Z') / 1000), now), 'fresh');
  assert.equal(freshnessOf(Date.parse('2024-01-01T00:00:00Z'), now), 'stale');
});

test('validation drops unsourced and unretrieved claims', () => {
  const sources = [{ url: GOV, title: 'GovHK', host: 'www.gov.hk', kind: 'official' }];
  const roadmap = validateRoadmap({
    title: 't',
    steps: [{
      title: 'step',
      claims: [
        { text: 'kept', sourceUrl: GOV },
        { text: 'missing' },
        { text: 'invented', sourceUrl: 'https://example.com/no' },
        { text: 'script', sourceUrl: 'javascript:alert(1)' },
      ],
      materials: [],
      cost: null,
      time: null,
    }],
    conflicts: [{
      topic: 'one side',
      positions: [{ text: 'only one', sourceUrl: GOV }],
    }],
  }, sources, { locale: 'zh-Hans', identity: 'hk-resident', matter: 'matter', mode: 'live' });
  assert.equal(roadmap.steps.length, 1);
  assert.deepEqual(roadmap.steps[0].claims.map((claim) => claim.text), ['kept']);
  assert.equal(roadmap.conflicts.length, 0);
  assert.ok(roadmap.droppedClaims.some((item) => item.reason === 'missing_source'));
  assert.ok(roadmap.droppedClaims.some((item) => item.reason === 'source_not_retrieved'));
  assert.equal(canonicalUrl('javascript:alert(1)'), null);
});

test('ten fixtures each validate into sourced steps', () => {
  assert.equal(FIXTURES.length, 10);
  for (const locale of ['zh-Hans', 'zh-Hant', 'en']) {
    for (const fixture of FIXTURES) {
      const local = localizeFixture(fixture, locale);
      assert.ok(local.subquestions.length >= 3 && local.subquestions.length <= 6, fixture.id);
      const roadmap = validateRoadmap(local, local.sources, {
        locale,
        identity: 'hk-resident',
        matter: fixture.id,
        mode: 'mock',
      });
      assert.ok(roadmap.steps.length >= 1, `${fixture.id} ${locale}`);
      const allowed = new Set(roadmap.sources.map((source) => source.url));
      for (const step of roadmap.steps) {
        for (const claim of [...step.claims, ...step.materials.map((item) => ({ text: item.name, sourceUrl: item.sourceUrl })), step.cost, step.time].filter(Boolean)) {
          assert.ok(claim.sourceUrl, claim.text);
          assert.ok(allowed.has(claim.sourceUrl), `${fixture.id} ${claim.sourceUrl}`);
        }
      }
    }
  }
});

test('health, oauth, quota and hot list degrade without secrets', async () => {
  const server = createApp({ env: {} });
  const port = await listen(server);
  try {
    const health = await fetch(`http://127.0.0.1:${port}/api/health`);
    const body = await health.json();
    assert.equal(body.ok, true);
    assert.equal(body.zhihu, 'mock');
    assert.equal(body.llm, 'mock');
    assert.equal(body.oauth, false);

    const oauth = await fetch(`http://127.0.0.1:${port}/oauth/zhihu/start`);
    assert.equal(oauth.status, 503);
    const oauthBody = await oauth.json();
    assert.equal(oauthBody.enabled, false);

    const quota = await fetch(`http://127.0.0.1:${port}/api/quota`);
    const quotaBody = await quota.json();
    assert.equal(quotaBody.mode, 'mock');
    assert.deepEqual(quotaBody.items, []);

    const hot1 = await (await fetch(`http://127.0.0.1:${port}/api/hot-bay`)).json();
    assert.equal(hot1.cached, false);
    assert.ok(hot1.items.length >= 1);
    const hot2 = await (await fetch(`http://127.0.0.1:${port}/api/hot-bay`)).json();
    assert.equal(hot2.cached, true);
  } finally {
    await close(server);
  }
});

test('mock /api/plan streams a sourced roadmap', async () => {
  const server = createApp({ env: {} });
  const port = await listen(server);
  try {
    const missing = await fetch(`http://127.0.0.1:${port}/api/plan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identity: '', matter: '' }),
    });
    assert.equal(missing.status, 400);

    const response = await fetch(`http://127.0.0.1:${port}/api/plan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identity: 'hk-resident',
        matter: '人在香港，想给港澳居民来往内地通行证续签。',
        locale: 'zh-Hans',
      }),
    });
    assert.equal(response.headers.get('content-type').includes('text/event-stream'), true);
    const parsed = events(await response.text());
    const roadmap = parsed.find((item) => item.event === 'roadmap').data;
    assert.equal(roadmap.mode, 'mock');
    assert.ok(roadmap.degradedMessage);
    assert.ok(roadmap.steps.length >= 1);
    assert.ok(roadmap.steps.every((step) => step.claims.every((claim) => claim.sourceUrl.startsWith('http'))));
    const done = parsed.find((item) => item.event === 'done').data;
    assert.equal(done.ok, true);

    const ask = await fetch(`http://127.0.0.1:${port}/api/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ planId: done.id, question: '材料以哪一页为准', locale: 'zh-Hans' }),
    });
    const answer = await ask.json();
    assert.equal(answer.deep, false);
    assert.ok(answer.citations.length >= 1);
  } finally {
    await close(server);
  }
});

test('/api/plan drops claims the model did not retrieve', async () => {
  const zhihu = {
    live: true,
    searchBundle: async () => [{
      url: GOV,
      title: 'GovHK',
      host: 'www.gov.hk',
      kind: 'official',
      snippet: 'residents',
    }],
  };
  const llm = {
    live: true,
    decompose: async () => [
      { question: '一', keywords: ['a'] },
      { question: '二', keywords: ['b'] },
      { question: '三', keywords: ['c'] },
    ],
    synthesize: async () => ({
      title: '核对',
      steps: [{
        title: '只留有出处的',
        claims: [
          { text: '保留', sourceUrl: GOV },
          { text: '没有链接' },
          { text: '编造的网址', sourceUrl: 'https://example.com/invented' },
        ],
      }],
      conflicts: [],
    }),
  };
  const server = createApp({ env: {}, zhihu, llm });
  const port = await listen(server);
  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/plan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identity: 'hk-resident', matter: '核对来源是否被丢掉', locale: 'en' }),
    });
    const parsed = events(await response.text());
    const roadmap = parsed.find((item) => item.event === 'roadmap').data;
    assert.equal(roadmap.mode, 'live');
    assert.deepEqual(roadmap.steps[0].claims.map((claim) => claim.text), ['保留']);
    assert.ok(roadmap.droppedClaims.length >= 2);
  } finally {
    await close(server);
  }
});

test('auth failure is a streamed error and does not invent a roadmap', async () => {
  const zhihu = {
    live: true,
    searchBundle: async () => { throw new UpstreamError('auth', 'secret rejected'); },
  };
  const llm = {
    live: true,
    decompose: async () => [
      { question: '一', keywords: [] },
      { question: '二', keywords: [] },
      { question: '三', keywords: [] },
    ],
  };
  const server = createApp({ env: {}, zhihu, llm });
  const port = await listen(server);
  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/plan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identity: 'sz-worker', matter: '社保入口', locale: 'zh-Hant' }),
    });
    const parsed = events(await response.text());
    assert.equal(parsed.some((item) => item.event === 'roadmap'), false);
    const error = parsed.find((item) => item.event === 'error').data;
    assert.equal(error.error, 'auth');
    assert.match(error.message, /Access Secret/);
  } finally {
    await close(server);
  }
});

test('default port falls back to 9000 and bind remains configurable', () => {
  const config = loadConfig({});
  assert.equal(config.port, 9000);
  assert.equal(config.oauthRedirect, 'http://127.0.0.1:9000/oauth/zhihu/callback');
  const custom = loadConfig({ PORT: '47821' });
  assert.equal(custom.port, 47821);
});

test('readDotEnv parses a file and skips comments', () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'baypass-env-'));
  const file = path.join(dir, '.env');
  writeFileSync(file, 'BAYPASS_TEST_EMPTY=from-file\n# comment\nBAYPASS_TEST_QUOTED="quoted"\n');
  const parsed = readDotEnv(file);
  assert.equal(parsed.BAYPASS_TEST_EMPTY, 'from-file');
  assert.equal(parsed.BAYPASS_TEST_QUOTED, 'quoted');
  assert.equal(Object.hasOwn(parsed, 'comment'), false);
  assert.deepEqual(readDotEnv(path.join(dir, 'missing.env')), {});
});

test('selectOfficialHosts narrows jurisdictions and classifies hosts', () => {
  const hkOnly = selectOfficialHosts({ identity: 'hk-resident', matter: '香港薪俸税报税' });
  assert.ok(hkOnly.includes('www.gov.hk'));
  assert.equal(hkOnly.includes('www.gov.mo'), false);
  const moGd = selectOfficialHosts({ corridor: 'mo-gd', matter: '跨境出行' });
  assert.ok(moGd.includes('www.gov.mo'));
  assert.ok(moGd.includes('www.gdzwfw.gov.cn'));
  assert.equal(moGd.includes('www.gov.hk'), false);
  assert.equal(normalizeCorridor('hk-gd'), 'hk-gd');
  assert.equal(normalizeCorridor('unknown'), 'auto');
  const allFallback = selectOfficialHosts({ identity: 'company-admin', matter: '跨境业务咨询' });
  assert.ok(allFallback.length >= 8);
  assert.equal(hostJurisdiction('www.immd.gov.hk'), 'hk');
  assert.equal(hostJurisdiction('www.gdzwfw.gov.cn'), 'gd');
  assert.equal(hostJurisdiction('www.dsat.gov.mo'), 'mo');
  assert.equal(hostJurisdiction('www.nia.gov.cn'), 'cn');
  assert.equal(hostJurisdiction('www.zhihu.com'), 'zhihu');
});

test('validateRoadmap annotates step jurisdictions and stale Zhihu warnings', () => {
  const zhihuUrl = 'https://www.zhihu.com/question/123456';
  const sources = [
    { url: GOV, title: 'GovHK', host: 'www.gov.hk', kind: 'official', publishedAt: Date.now() },
    {
      url: zhihuUrl,
      title: '老帖攻略',
      host: 'www.zhihu.com',
      kind: 'zhihu',
      author: '湾区答主',
      voteUpCount: 320,
      snippet: '三年前的经验',
      publishedAt: Date.parse('2023-01-01T00:00:00Z'),
    },
  ];
  const roadmap = validateRoadmap({
    title: '对照',
    steps: [{
      title: '核对香港入口与社区旧帖',
      claims: [
        { text: '官网说明', sourceUrl: GOV },
        { text: '社区经验', sourceUrl: zhihuUrl },
      ],
    }],
  }, sources, { locale: 'zh-Hans', identity: 'hk-resident', matter: '测试', mode: 'live' });
  assert.deepEqual(roadmap.steps[0].jurisdictions, ['hk']);
  assert.equal(roadmap.staleWarnings.length, 1);
  assert.equal(roadmap.staleWarnings[0].url, zhihuUrl);
  const zhBasis = roadmap.steps[0].basis.find((b) => b.kind === 'zhihu');
  assert.equal(zhBasis.author, '湾区答主');
  assert.equal(zhBasis.voteUpCount, 320);
  assert.equal(zhBasis.freshness, 'stale');
});

test('OAuth start, state check, lossless uid profile, session cookie and logout', async () => {
  const rawUid = '969570047710216201';
  const parsed = parseProfileJsonLossless(`{"uid":${rawUid},"fullname":"测试用户"}`);
  assert.equal(parsed.uid, rawUid);

  const oauthTokens = new Map();
  const oauthFetch = async (url) => {
    if (String(url).includes('/access_token')) {
      return new Response(JSON.stringify({ access_token: 'secret-oauth-token-xyz', token_type: 'Bearer', expires_in: 3600 }), { status: 200 });
    }
    if (String(url).includes('/user')) {
      return new Response(`{"uid":${rawUid},"hash_id":"abc123","fullname":"湾区旅人","headline":"深港通勤","avatar_path":"https://picx.zhimg.com/a.jpg"}`, { status: 200 });
    }
    return new Response('not found', { status: 404 });
  };
  const server = createApp({
    env: {
      ZHIHU_APP_ID: 'app-test-1',
      ZHIHU_APP_KEY: 'super-secret-app-key-123456',
      ZHIHU_OAUTH_REDIRECT_URI: 'http://127.0.0.1:9000/oauth/zhihu/callback',
    },
    oauthTokens,
    oauthFetch,
  });
  const port = await listen(server);
  try {
    const startRes = await fetch(`http://127.0.0.1:${port}/oauth/zhihu/start`, { redirect: 'manual' });
    assert.equal(startRes.status, 302);
    const loc = new URL(startRes.headers.get('location'));
    const state = loc.searchParams.get('state');
    assert.ok(state);
    const stateCookie = startRes.headers.get('set-cookie').split(';')[0];

    const badCb = await fetch(`http://127.0.0.1:${port}/oauth/zhihu/callback?code=c1&state=wrong`, {
      headers: { cookie: stateCookie },
      redirect: 'manual',
    });
    assert.equal(badCb.status, 400);

    const okCb = await fetch(`http://127.0.0.1:${port}/oauth/zhihu/callback?code=c1&state=${encodeURIComponent(state)}`, {
      headers: { cookie: stateCookie },
      redirect: 'manual',
    });
    assert.equal(okCb.status, 302);
    assert.equal(okCb.headers.get('location'), '/?oauth=ok');
    const setCookies = okCb.headers.getSetCookie();
    const sessionLine = setCookies.find((c) => c.startsWith('baypass_session='));
    assert.ok(sessionLine);
    assert.equal(sessionLine.includes('secret-oauth-token-xyz'), false);
    assert.equal(oauthTokens.size, 1);

    const statusRes = await fetch(`http://127.0.0.1:${port}/api/oauth/status`, {
      headers: { cookie: sessionLine.split(';')[0] },
    });
    const statusBody = await statusRes.json();
    assert.equal(statusBody.enabled, true);
    assert.equal(statusBody.loggedIn, true);
    assert.equal(statusBody.user.uid, rawUid);
    assert.equal(statusBody.user.fullname, '湾区旅人');

    const logoutRes = await fetch(`http://127.0.0.1:${port}/oauth/zhihu/logout`, {
      method: 'POST',
      headers: { cookie: sessionLine.split(';')[0] },
    });
    assert.equal(logoutRes.status, 200);
    assert.equal(oauthTokens.size, 0);
  } finally {
    await close(server);
  }
});

test('Zhihu callback accepts code or authorization_code and rejects neither', async () => {
  const exchanged = [];
  const oauthFetch = async (url, init) => {
    if (String(url).includes('/access_token')) {
      exchanged.push(new URLSearchParams(init?.body).get('code'));
      return new Response(JSON.stringify({
        access_token: 'placeholder-access-token',
        token_type: 'Bearer',
        expires_in: 3600,
      }), { status: 200 });
    }
    if (String(url).includes('/user')) {
      return new Response('{"uid":"100000000000000001","fullname":"placeholder-user"}', { status: 200 });
    }
    return new Response('not found', { status: 404 });
  };
  const server = createApp({
    env: {
      ZHIHU_APP_ID: 'app-test-1',
      ZHIHU_APP_KEY: 'super-secret-app-key-123456',
      ZHIHU_OAUTH_REDIRECT_URI: 'http://127.0.0.1:9000/oauth/zhihu/callback',
    },
    oauthFetch,
  });
  const port = await listen(server);
  try {
    const startRes = await fetch(`http://127.0.0.1:${port}/oauth/zhihu/start`, { redirect: 'manual' });
    assert.equal(startRes.status, 302);
    const state = new URL(startRes.headers.get('location')).searchParams.get('state');
    const stateCookie = startRes.headers.get('set-cookie').split(';')[0];
    const callback = (query) => fetch(`http://127.0.0.1:${port}/oauth/zhihu/callback?${query}`, {
      headers: { cookie: stateCookie },
      redirect: 'manual',
    });

    const missing = await callback(`state=${encodeURIComponent(state)}`);
    assert.equal(missing.status, 400);
    assert.deepEqual(await missing.json(), { error: 'missing_code', message: '授权回调里没有 code。' });
    assert.deepEqual(exchanged, []);

    const viaCode = await callback(`code=placeholder-code&state=${encodeURIComponent(state)}`);
    assert.equal(viaCode.status, 302);
    assert.equal(viaCode.headers.get('location'), '/?oauth=ok');

    const viaAuthorizationCode = await callback(
      `authorization_code=placeholder-authorization-code&state=${encodeURIComponent(state)}`,
    );
    assert.equal(viaAuthorizationCode.status, 302);
    assert.equal(viaAuthorizationCode.headers.get('location'), '/?oauth=ok');
    assert.deepEqual(exchanged, ['placeholder-code', 'placeholder-authorization-code']);

    const badState = await callback('authorization_code=placeholder-authorization-code&state=wrong');
    assert.equal(badState.status, 400);
    assert.deepEqual(await badState.json(), {
      error: 'invalid_state',
      message: 'OAuth state 校验未通过，请回到首页重新点击知乎登录。',
    });
    assert.deepEqual(exchanged, ['placeholder-code', 'placeholder-authorization-code']);
  } finally {
    await close(server);
  }
});

test('/api/ask works statelessly when client sends compact roadmap fallback', async () => {
  const server = createApp({ env: {} });
  const port = await listen(server);
  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        planId: 'missing-after-worker-recycle',
        question: 'GovHK 怎么看',
        locale: 'zh-Hans',
        roadmap: {
          title: '测试路线',
          sources: [{ url: GOV, title: 'GovHK Residents', host: 'www.gov.hk', kind: 'official', snippet: 'GovHK' }],
        },
      }),
    });
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.deepEqual(body.citations, [GOV]);
  } finally {
    await close(server);
  }
});
