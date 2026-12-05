import { createCache, createDailyQuota } from './cache.js';
import { loadConfig, normalizeLocale } from './config.js';
import { publicError } from './errors.js';
import { filterBayHot, mockHotBay, mockQuestions } from './mock.js';
import {
  SESSION_COOKIE,
  STATE_COOKIE,
  authorizeUrl,
  exchangeCode,
  fetchUserProfile,
  oauthStatus,
  parseCookies,
  randomState,
  serializeCookie,
  signPayload,
  verifyPayload,
} from './oauth.js';
import { runAsk, runPlan } from './plan.js';
import { createLlm } from './llm.js';
import { createZhihu } from './zhihu.js';

const encoder = new TextEncoder();
const decoder = new TextDecoder();

export const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
};

function extname(name) {
  const i = String(name || '').lastIndexOf('.');
  return i >= 0 ? name.slice(i) : '';
}

function asBytes(chunk) {
  if (chunk == null) return new Uint8Array();
  if (typeof chunk === 'string') return encoder.encode(chunk);
  if (chunk instanceof Uint8Array) return chunk;
  if (ArrayBuffer.isView(chunk)) return new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength);
  if (chunk instanceof ArrayBuffer) return new Uint8Array(chunk);
  return encoder.encode(String(chunk));
}

export function publicRelPath(pathname) {
  const rel = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const parts = rel.split('/');
  if (!rel || parts.some((part) => !part || part === '.' || part === '..')) return null;
  if (rel.includes('\\') || rel.includes('\0')) return null;
  return rel;
}

export function sendJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': encoder.encode(payload).byteLength,
  });
  res.end(payload);
}

export function startSse(res) {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no',
  });
  return (event, data) => {
    res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  };
}

export function readBody(req, limit = 1_000_000) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      const bytes = asBytes(chunk);
      size += bytes.byteLength;
      if (size > limit) {
        reject(Object.assign(new Error('body too large'), { kind: 'bad_request' }));
        req.destroy();
        return;
      }
      chunks.push(bytes);
    });
    req.on('end', () => {
      const total = chunks.reduce((n, part) => n + part.byteLength, 0);
      const out = new Uint8Array(total);
      let offset = 0;
      for (const part of chunks) {
        out.set(part, offset);
        offset += part.byteLength;
      }
      resolve(decoder.decode(out));
    });
    req.on('error', reject);
  });
}

export async function readJson(req) {
  const raw = await readBody(req);
  if (!raw.trim()) return {};
  try {
    return JSON.parse(raw);
  } catch {
    const error = new Error('bad json');
    error.kind = 'bad_json';
    throw error;
  }
}

async function serveStatic(res, pathname, readPublic) {
  const rel = publicRelPath(pathname);
  if (!rel) {
    sendJson(res, 403, { error: 'forbidden', message: 'Path is not available.' });
    return;
  }
  if (typeof readPublic !== 'function') {
    sendJson(res, 404, { error: 'not_found', message: '找不到这个页面。' });
    return;
  }
  try {
    const file = await readPublic(rel);
    if (!file) {
      sendJson(res, 404, { error: 'not_found', message: '找不到这个页面。' });
      return;
    }
    const body = file.body !== undefined ? file.body : file;
    const type = file.type || TYPES[extname(rel)] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-cache' });
    res.end(body);
  } catch (error) {
    if (error && error.code === 'FORBIDDEN') {
      sendJson(res, 403, { error: 'forbidden', message: 'Path is not available.' });
      return;
    }
    sendJson(res, 404, { error: 'not_found', message: '找不到这个页面。' });
  }
}

function rememberPlan(plans, roadmap) {
  const id = globalThis.crypto.randomUUID();
  plans.set(id, roadmap);
  while (plans.size > 40) {
    const oldest = plans.keys().next().value;
    plans.delete(oldest);
  }
  return id;
}

export function createHandler(overrides = {}) {
  const config = overrides.config || loadConfig(overrides.env || {});
  const cache = overrides.cache || createCache();
  const zhihu = overrides.zhihu || createZhihu({ config, cache });
  const llm = overrides.llm || createLlm({ config });
  const plans = overrides.plans || new Map();
  const oauthTokens = overrides.oauthTokens || new Map();
  const oauthFetch = overrides.oauthFetch || globalThis.fetch;
  const hotQuota = overrides.hotQuota || createDailyQuota(100);
  const readPublic = overrides.readPublic;
  let hotCache = null;

  function isHttpsRequest(req) {
    const proto = String(req.headers?.['x-forwarded-proto'] || '').toLowerCase();
    if (proto === 'https') return true;
    return /^https:/i.test(config.oauthRedirect || '');
  }

  async function readSession(req) {
    if (!config.oauthEnabled) return null;
    const cookies = parseCookies(req.headers?.cookie);
    const raw = cookies[SESSION_COOKIE];
    if (!raw) return null;
    return verifyPayload(config.oauthAppKey, raw);
  }

  async function handle(req, res) {
    const url = new URL(req.url || '/', 'http://127.0.0.1');
    const pathname = url.pathname;
    const locale = normalizeLocale(url.searchParams.get('locale'));

    if (req.method === 'GET' && pathname === '/api/health') {
      sendJson(res, 200, {
        ok: true,
        service: 'baypass',
        zhihu: zhihu.live ? 'live' : 'mock',
        llm: llm.live ? 'live' : 'mock',
        oauth: config.oauthEnabled,
        now: new Date().toISOString(),
      });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/quota') {
      if (!zhihu.live) {
        sendJson(res, 200, {
          mode: 'mock',
          items: [],
          degradedMessage: '未配置 Access Secret，不能查询真实额度。',
        });
        return;
      }
      const items = await zhihu.quota(url.searchParams.get('ids') || undefined);
      sendJson(res, 200, { mode: 'live', items });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/oauth/status') {
      const session = await readSession(req);
      sendJson(res, 200, oauthStatus(config, locale, session));
      return;
    }

    if (req.method === 'GET' && pathname === '/oauth/zhihu/start') {
      const status = oauthStatus(config, locale);
      if (!status.enabled) {
        sendJson(res, 503, status);
        return;
      }
      const state = randomState();
      const signedState = await signPayload(config.oauthAppKey, { state, exp: Date.now() + 10 * 60 * 1000 });
      const stateCookie = serializeCookie(STATE_COOKIE, signedState, {
        maxAge: 600,
        secure: isHttpsRequest(req),
      });
      res.writeHead(302, {
        Location: authorizeUrl(config, state),
        'Set-Cookie': stateCookie,
        'Cache-Control': 'no-store',
      });
      res.end();
      return;
    }

    if (req.method === 'GET' && pathname === '/oauth/zhihu/callback') {
      const status = oauthStatus(config, locale);
      if (!status.enabled) {
        sendJson(res, 503, status);
        return;
      }
      // Live Zhihu redirects with authorization_code; standard OAuth uses code.
      const code = url.searchParams.get('authorization_code') || url.searchParams.get('code');
      const state = url.searchParams.get('state');
      if (!code) {
        sendJson(res, 400, { error: 'missing_code', message: '授权回调里没有 code。' });
        return;
      }
      const cookies = parseCookies(req.headers?.cookie);
      const stored = await verifyPayload(config.oauthAppKey, cookies[STATE_COOKIE]);
      if (!stored || !state || stored.state !== state) {
        sendJson(res, 400, { error: 'invalid_state', message: 'OAuth state 校验未通过，请回到首页重新点击知乎登录。' });
        return;
      }
      const secure = isHttpsRequest(req);
      const tokenData = await exchangeCode(config, code, oauthFetch);
      const profile = await fetchUserProfile(tokenData.accessToken, oauthFetch);
      const sid = globalThis.crypto.randomUUID();
      oauthTokens.set(sid, {
        accessToken: tokenData.accessToken,
        expiresAt: tokenData.expiresIn ? Date.now() + Number(tokenData.expiresIn) * 1000 : Date.now() + 7 * 24 * 3600 * 1000,
      });
      while (oauthTokens.size > 200) {
        const oldest = oauthTokens.keys().next().value;
        oauthTokens.delete(oldest);
      }
      const sessionCookieValue = await signPayload(config.oauthAppKey, {
        sid,
        uid: profile.uid,
        hashId: profile.hashId,
        fullname: profile.fullname,
        headline: profile.headline,
        avatarPath: profile.avatarPath,
        exp: Date.now() + 7 * 24 * 3600 * 1000,
      });
      res.writeHead(302, {
        Location: '/?oauth=ok',
        'Cache-Control': 'no-store',
        'Set-Cookie': [
          serializeCookie(STATE_COOKIE, '', { maxAge: 0, secure }),
          serializeCookie(SESSION_COOKIE, sessionCookieValue, { maxAge: 7 * 24 * 3600, secure }),
        ],
      });
      res.end();
      return;
    }

    if (req.method === 'POST' && pathname === '/oauth/zhihu/logout') {
      const session = await readSession(req);
      if (session?.sid) oauthTokens.delete(session.sid);
      const payload = JSON.stringify({ ok: true });
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'Set-Cookie': serializeCookie(SESSION_COOKIE, '', { maxAge: 0, secure: isHttpsRequest(req) }),
        'Content-Length': encoder.encode(payload).byteLength,
      });
      res.end(payload);
      return;
    }

    if (req.method === 'GET' && (pathname === '/api/search' || pathname === '/api/global')) {
      const query = (url.searchParams.get('q') || '').trim();
      if (!query) {
        sendJson(res, 400, { error: 'missing', message: '缺少查询词。' });
        return;
      }
      if (!zhihu.live) {
        const questions = mockQuestions(query);
        sendJson(res, 200, {
          mode: 'mock',
          items: questions,
          degradedMessage: '未配置 Access Secret，返回的是示例问题链接，不是搜索结果。',
        });
        return;
      }
      const items = pathname === '/api/global'
        ? await zhihu.searchOfficial(query)
        : await zhihu.searchZhihu(query);
      sendJson(res, 200, { mode: 'live', items, empty: items.length === 0 });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/hot') {
      if (!zhihu.live) {
        sendJson(res, 200, {
          mode: 'mock',
          items: mockHotBay(),
          degradedMessage: '未配置 Access Secret，这不是实时热榜。',
        });
        return;
      }
      const items = await zhihu.hotList(Number(url.searchParams.get('limit') || 10));
      sendJson(res, 200, { mode: 'live', items, empty: items.length === 0 });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/hot-bay') {
      const now = Date.now();
      if (hotCache && hotCache.locale === locale && hotCache.expiresAt > now) {
        sendJson(res, 200, { ...hotCache.body, cached: true });
        return;
      }
      if (!zhihu.live) {
        const body = {
          mode: 'mock',
          items: filterBayHot(mockHotBay(locale)),
          cached: false,
          degradedMessage: {
            'zh-Hans': '未配置 Access Secret。湾区热榜是内置示例，缓存 10 分钟，真实调用每天最多 100 次。',
            'zh-Hant': '未配置 Access Secret。灣區熱榜是內置示例，快取 10 分鐘，真實呼叫每天最多 100 次。',
            en: 'No access secret is configured. This Bay Area list is a built-in sample, cached for 10 minutes. Live calls are capped at 100 a day.',
          }[locale],
        };
        hotCache = { expiresAt: now + config.hotTtlMs, locale, body };
        sendJson(res, 200, body);
        return;
      }
      if (!hotQuota.tryTake()) {
        sendJson(res, 429, {
          error: 'quota',
          message: '湾区热榜今天的 100 次额度已用完。10 分钟缓存内的重复打开不计入次数。',
        });
        return;
      }
      const items = filterBayHot(await zhihu.hotList(30));
      const body = { mode: 'live', items, cached: false, empty: items.length === 0 };
      hotCache = { expiresAt: now + config.hotTtlMs, locale, body };
      sendJson(res, 200, body);
      return;
    }

    if (req.method === 'GET' && pathname === '/api/answers') {
      const questionUrl = url.searchParams.get('questionUrl') || '';
      if (!questionUrl) {
        sendJson(res, 400, { error: 'missing', message: '缺少问题链接。' });
        return;
      }
      if (!zhihu.live) {
        sendJson(res, 200, {
          mode: 'mock',
          items: [],
          degradedMessage: '未配置 Access Secret，不能读取回答摘要。',
        });
        return;
      }
      const data = await zhihu.answers(questionUrl);
      sendJson(res, 200, { mode: 'live', ...data, empty: data.items.length === 0 });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/recommend') {
      const query = url.searchParams.get('q') || '';
      if (!zhihu.live) {
        sendJson(res, 200, {
          mode: 'mock',
          items: mockQuestions(query),
          degradedMessage: '未配置 Access Secret，这些是示例问题，点开是知乎搜索。',
        });
        return;
      }
      const items = await zhihu.recommend(query);
      sendJson(res, 200, { mode: 'live', items, empty: items.length === 0 });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/questions') {
      const query = url.searchParams.get('q') || '';
      if (!zhihu.live) {
        sendJson(res, 200, {
          mode: 'mock',
          items: mockQuestions(query, locale),
          degradedMessage: {
            'zh-Hans': '未配置 Access Secret。下面的链接会打开知乎搜索，不是推荐接口的原题。',
            'zh-Hant': '未配置 Access Secret。下面的連結會打開知乎搜尋，不是推薦介面的原題。',
            en: 'No access secret is configured. These links open Zhihu search. They are not questions returned by the recommendation API.',
          }[locale],
        });
        return;
      }
      const items = await zhihu.recommend(query, 6);
      sendJson(res, 200, { mode: 'live', items, empty: items.length === 0 });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/plan') {
      let body;
      try {
        body = await readJson(req);
      } catch {
        sendJson(res, 400, { error: 'bad_json', message: '请求不是 JSON。' });
        return;
      }
      const identity = String(body.identity || '').trim();
      const matter = String(body.matter || '').trim();
      const planLocale = normalizeLocale(body.locale);
      const corridor = String(body.corridor || 'auto').trim();
      if (!identity || !matter) {
        sendJson(res, 400, { error: 'missing', message: '先选择身份，并写下一件具体的事。' });
        return;
      }
      if (matter.length > 2000) {
        sendJson(res, 400, { error: 'too_long', message: '这件事请写在 2000 字以内。' });
        return;
      }
      const send = startSse(res);
      try {
        const result = await runPlan({
          identity,
          matter,
          locale: planLocale,
          corridor,
          llm,
          zhihu,
          onEvent: send,
        });
        const id = rememberPlan(plans, result.roadmap);
        send('roadmap', { ...result.roadmap, id });
        send('done', { ok: true, id });
      } catch (error) {
        send('error', publicError(error, planLocale));
        send('done', { ok: false });
      }
      res.end();
      return;
    }

    if (req.method === 'POST' && pathname === '/api/ask') {
      const body = await readJson(req);
      const planLocale = normalizeLocale(body.locale);
      const question = String(body.question || '').trim();
      if (!question) {
        sendJson(res, 400, { error: 'missing', message: '写一下想追问的点。' });
        return;
      }
      const roadmap = plans.get(body.planId) || body.roadmap || null;
      if (!roadmap) {
        sendJson(res, 404, { error: 'no_plan', message: '没有找到这场路线。请先生成路线，再追问。' });
        return;
      }
      const answer = await runAsk({
        question,
        roadmap,
        deep: Boolean(body.deep),
        locale: planLocale,
        llm,
        zhihu,
      });
      sendJson(res, 200, answer);
      return;
    }

    if (req.method === 'POST' && pathname === '/api/llm/chat') {
      if (!llm.live) {
        sendJson(res, 503, {
          error: 'unconfigured',
          message: '没有可用的 LLM_API_KEY。调试对话不会用假回复冒充模型。',
        });
        return;
      }
      const body = await readJson(req);
      const messages = Array.isArray(body.messages) ? body.messages : [];
      const content = await llm.chat(messages);
      sendJson(res, 200, { content });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/zhida') {
      const body = await readJson(req);
      const planLocale = normalizeLocale(body.locale);
      const content = String(body.content || '').trim();
      if (!content) {
        sendJson(res, 400, { error: 'missing', message: '缺少问题。' });
        return;
      }
      const send = startSse(res);
      if (!zhihu.live) {
        send('error', {
          error: 'unconfigured',
          message: planLocale === 'en'
            ? 'Zhida is not called without an access secret.'
            : '没有 Access Secret，不会调用知乎直答。',
        });
        send('done', { ok: false });
        res.end();
        return;
      }
      try {
        await zhihu.zhida([{ role: 'user', content }], {
          stream: true,
          onChunk: (delta) => send('delta', { text: delta }),
        });
        send('done', { ok: true });
      } catch (error) {
        send('error', publicError(error, planLocale));
        send('done', { ok: false });
      }
      res.end();
      return;
    }

    if (pathname.startsWith('/api/') || pathname.startsWith('/oauth/')) {
      sendJson(res, 404, { error: 'not_found', message: '没有这个接口。' });
      return;
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      sendJson(res, 405, { error: 'method', message: '这个地址只接受 GET。' });
      return;
    }
    await serveStatic(res, pathname, readPublic);
  }

  return handle;
}
