import { UpstreamError } from './errors.js';

const DISABLED = {
  'zh-Hans': '知乎 OAuth 还没打开。在环境变量里同时设置 ZHIHU_APP_ID 和 ZHIHU_APP_KEY 之后，这条登录路径才会工作。',
  'zh-Hant': '知乎 OAuth 還沒打開。在環境變數裡同時設定 ZHIHU_APP_ID 和 ZHIHU_APP_KEY 之後，這條登入路徑才會工作。',
  en: 'Zhihu OAuth is off until ZHIHU_APP_ID and ZHIHU_APP_KEY are both set.',
};

export function oauthStatus(config, locale = 'zh-Hans') {
  if (!config.oauthEnabled) {
    return { enabled: false, message: DISABLED[locale] || DISABLED['zh-Hans'] };
  }
  return { enabled: true, message: null };
}

export function authorizeUrl(config) {
  const url = new URL('https://openapi.zhihu.com/authorize');
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('app_id', config.oauthAppId);
  url.searchParams.set('redirect_uri', config.oauthRedirect);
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
