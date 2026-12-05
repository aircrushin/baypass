import { createHandler } from '../../src/handler.js';
import { serveToFetch } from './http-shim.js';
import { publicAssets } from './public-assets.js';

// Names only. Values come from Worker secrets or [vars] at deploy time, never from a committed file.
export const BINDING_KEYS = [
  'ZHIHU_ACCESS_SECRET',
  'ZHIHU_OPENAPI_BASE_URL',
  'LLM_API_KEY',
  'LLM_BASE_URL',
  'LLM_MODEL',
  'ZHIHU_APP_ID',
  'ZHIHU_APP_KEY',
  'ZHIHU_OAUTH_APP_ID',
  'ZHIHU_OAUTH_APP_KEY',
  'ZHIHU_OAUTH_REDIRECT_URI',
];

export function envFromBindings(env = {}) {
  const out = {};
  for (const key of BINDING_KEYS) {
    const value = env[key];
    if (typeof value === 'string' && value.length) out[key] = value;
  }
  return out;
}

export async function readPublicAsset(rel) {
  const file = publicAssets[rel];
  if (!file) return null;
  return { body: file.body, type: file.type };
}

function presenceKey(fileEnv) {
  return BINDING_KEYS.map((key) => (fileEnv[key] ? '1' : '0')).join('');
}

let cachedHandle;
let cachedPresence = '';

export function getHandle(env) {
  const fileEnv = envFromBindings(env);
  const presence = presenceKey(fileEnv);
  if (!cachedHandle || cachedPresence !== presence) {
    cachedHandle = createHandler({ env: fileEnv, readPublic: readPublicAsset });
    cachedPresence = presence;
  }
  return cachedHandle;
}

export default {
  async fetch(request, env) {
    return serveToFetch(getHandle(env), request);
  },
};
