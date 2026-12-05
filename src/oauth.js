import { UpstreamError } from './errors.js';

const encoder = new TextEncoder();
const decoder = new TextDecoder();

const DISABLED = {
  'zh-Hans': '知乎 OAuth 还没打开。在环境变量里同时设置 ZHIHU_APP_ID 和 ZHIHU_APP_KEY 之后，这条登录路径才会工作。',
  'zh-Hant': '知乎 OAuth 還沒打開。在環境變數裡同時設定 ZHIHU_APP_ID 和 ZHIHU_APP_KEY 之後，這條登入路徑才會工作。',
  en: 'Zhihu OAuth is off until ZHIHU_APP_ID and ZHIHU_APP_KEY are both set.',
};

export const STATE_COOKIE = 'baypass_oauth_state';
export const SESSION_COOKIE = 'baypass_session';

function toBase64Url(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(str) {
  const pad = '='.repeat((4 - (str.length % 4)) % 4);
  const binary = atob(str.replace(/-/g, '+').replace(/_/g, '/') + pad);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) out[i] = binary.charCodeAt(i);
  return out;
}

async function hmacSign(secret, message) {
  const key = await globalThis.crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await globalThis.crypto.subtle.sign('HMAC', key, encoder.encode(message));
  return toBase64Url(new Uint8Array(sig));
}

function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function parseCookies(header) {
  const out = {};
  for (const part of String(header || '').split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) out[key] = decodeURIComponent(val);
  }
  return out;
}

export function serializeCookie(name, value, { maxAge, secure = false, httpOnly = true, sameSite = 'Lax', path = '/' } = {}) {
  const parts = [`${name}=${encodeURIComponent(value)}`, `Path=${path}`, `SameSite=${sameSite}`];
  if (httpOnly) parts.push('HttpOnly');
  if (secure) parts.push('Secure');
  if (typeof maxAge === 'number') parts.push(`Max-Age=${maxAge}`);
  return parts.join('; ');
}

export function randomState() {
  const bytes = new Uint8Array(18);
  globalThis.crypto.getRandomValues(bytes);
  return toBase64Url(bytes);
}

export async function signPayload(secret, payload) {
  const body = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const sig = await hmacSign(secret, body);
  return `${body}.${sig}`;
}

export async function verifyPayload(secret, token) {
  if (!secret || typeof token !== 'string') return null;
  const dot = token.lastIndexOf('.');
  if (dot <= 0) return null;
  const body = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = await hmacSign(secret, body);
  if (!safeEqual(sig, expected)) return null;
  try {
    const parsed = JSON.parse(decoder.decode(fromBase64Url(body)));
    if (parsed && typeof parsed.exp === 'number' && parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

// Losslessly preserve 64-bit integer uid before JSON.parse (Zhihu uid can exceed Number.MAX_SAFE_INTEGER).
export function parseProfileJsonLossless(rawText) {
  const text = String(rawText || '').trim();
  if (!text) return null;
  const protectedUid = text.replace(/("uid"\s*:\s*)(\d{15,})/g, '$1"$2"');
  try {
    return JSON.parse(protectedUid);
  } catch {
    return null;
  }
}

export function oauthStatus(config, locale = 'zh-Hans', sessionUser = null) {
  if (!config.oauthEnabled) {
    return { enabled: false, loggedIn: false, user: null, message: DISABLED[locale] || DISABLED['zh-Hans'] };
  }
  return {
    enabled: true,
    loggedIn: Boolean(sessionUser),
    user: sessionUser
      ? {
          uid: sessionUser.uid || '',
          hashId: sessionUser.hashId || '',
          fullname: sessionUser.fullname || '',
          headline: sessionUser.headline || '',
          avatarPath: sessionUser.avatarPath || '',
        }
      : null,
    message: null,
  };
}

export function authorizeUrl(config, state) {
  const url = new URL('https://openapi.zhihu.com/authorize');
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('app_id', config.oauthAppId);
  url.searchParams.set('redirect_uri', config.oauthRedirect);
  if (state) url.searchParams.set('state', state);
  return url.toString();
}

export async function exchangeCode(config, code, fetchImpl = globalThis.fetch) {
  if (!config.oauthEnabled) {
    throw new UpstreamError('unconfigured', DISABLED['zh-Hans']);
  }
  if (!code) throw new UpstreamError('bad_response', 'Missing authorization code.');
  let response;
  try {
    response = await fetchImpl('https://openapi.zhihu.com/access_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        app_id: config.oauthAppId,
        app_key: config.oauthAppKey,
        grant_type: 'authorization_code',
        redirect_uri: config.oauthRedirect,
        code,
      }),
      signal: AbortSignal.timeout(20000),
    });
  } catch {
    throw new UpstreamError('network', 'OAuth token endpoint could not be reached.');
  }
  const payload = await response.json().catch(() => null);
  if (!response.ok || !payload || !payload.access_token) {
    throw new UpstreamError('auth', 'Zhihu did not return an access token.');
  }
  return {
    tokenType: payload.token_type || 'Bearer',
    expiresIn: payload.expires_in || null,
    accessToken: payload.access_token,
  };
}

export async function fetchUserProfile(accessToken, fetchImpl = globalThis.fetch) {
  if (!accessToken) throw new UpstreamError('auth', 'Missing OAuth access token.');
  let response;
  try {
    response = await fetchImpl('https://openapi.zhihu.com/user', {
      method: 'GET',
      headers: { Authorization: `Bearer ${accessToken}` },
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new UpstreamError('network', 'Zhihu user profile endpoint could not be reached.');
  }
  const raw = await response.text().catch(() => '');
  const payload = parseProfileJsonLossless(raw);
  if (!response.ok || !payload || typeof payload !== 'object') {
    throw new UpstreamError('auth', 'Zhihu did not return a valid user profile.');
  }
  if (payload.code && payload.code !== 20000 && payload.code !== 0) {
    throw new UpstreamError('auth', 'Zhihu user profile was rejected.');
  }
  const data = payload.data && typeof payload.data === 'object' ? payload.data : payload;
  const uid = data.uid != null ? String(data.uid) : '';
  const hashId = typeof data.hash_id === 'string' ? data.hash_id : '';
  if (!uid && !hashId) {
    throw new UpstreamError('auth', 'Zhihu user profile is missing user id.');
  }
  return {
    uid,
    hashId,
    fullname: typeof data.fullname === 'string' ? data.fullname : '',
    headline: typeof data.headline === 'string' ? data.headline : '',
    avatarPath: typeof data.avatar_path === 'string' ? data.avatar_path : '',
    url: typeof data.url === 'string' ? data.url : '',
  };
}
