const PLACEHOLDER = /placeholder|your[_-]?|changeme|xxx+|todo|example|sk-test|insert/i;

export const OFFICIAL_HOST_SUFFIXES = [
  'gov.hk',
  'immd.gov.hk',
  'hkma.gov.hk',
  'gd.gov.cn',
  'sz.gov.cn',
  'gdzwfw.gov.cn',
  'gov.mo',
  'nia.gov.cn',
  'mps.gov.cn',
];

export const OFFICIAL_SEARCH_HOSTS = [
  'www.gov.hk',
  'www.immd.gov.hk',
  'www.gd.gov.cn',
  'www.sz.gov.cn',
  'www.gov.mo',
  'www.hkma.gov.hk',
  'www.gdzwfw.gov.cn',
  'www.dsi.gov.mo',
];

export const JURISDICTION_HOSTS = {
  hk: ['www.gov.hk', 'www.immd.gov.hk', 'www.hkma.gov.hk'],
  gd: ['www.gd.gov.cn', 'www.sz.gov.cn', 'www.gdzwfw.gov.cn'],
  mo: ['www.gov.mo', 'www.dsi.gov.mo'],
};

export function hostJurisdiction(hostname) {
  const host = String(hostname || '').toLowerCase().replace(/\.$/, '');
  if (!host) return 'other';
  if (/(^|\.)zhihu\.com$/.test(host)) return 'zhihu';
  if (/(^|\.)gov\.hk$/.test(host)) return 'hk';
  if (/(^|\.)gov\.mo$/.test(host)) return 'mo';
  if (/(^|\.)(gd\.gov\.cn|sz\.gov\.cn|gdzwfw\.gov\.cn)$/.test(host)) return 'gd';
  if (/(^|\.)(nia\.gov\.cn|mps\.gov\.cn)$/.test(host)) return 'cn';
  return 'other';
}

export const CORRIDOR_JURISDICTIONS = {
  'hk-gd': ['hk', 'gd'],
  'gd-hk': ['gd', 'hk'],
  'mo-gd': ['mo', 'gd'],
  'hk-mo': ['hk', 'mo'],
};

export function normalizeCorridor(value) {
  const raw = String(value || '').trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(CORRIDOR_JURISDICTIONS, raw) ? raw : 'auto';
}

export function selectOfficialHosts({ identity = '', matter = '', corridor = 'auto', subquestions = [] } = {}) {
  const picked = new Set();
  const normCorridor = normalizeCorridor(corridor);
  if (normCorridor !== 'auto') {
    for (const j of CORRIDOR_JURISDICTIONS[normCorridor]) {
      (JURISDICTION_HOSTS[j] || []).forEach((h) => picked.add(h));
    }
  }
  const text = `${identity} ${matter} ${(subquestions || []).map((q) => `${q.question || ''} ${(q.keywords || []).join(' ')}`).join(' ')}`;
  if (/香港|港人|港车|港車|港硕|港碩|入境处|入境處|运输署|運輸署|金管局|薪俸税|薪俸稅|回乡证|回鄉證|hk|hong\s*kong|immd|hkma/i.test(text)) {
    JURISDICTION_HOSTS.hk.forEach((h) => picked.add(h));
  }
  if (/广东|廣東|深圳|珠海|广州|廣州|前海|横琴|橫琴|内地|內地|社保|公积金|公積金|政务|政務|口岸|回乡证|回鄉證|gd|sz|shenzhen|guangdong|mainland/i.test(text)) {
    JURISDICTION_HOSTS.gd.forEach((h) => picked.add(h));
  }
  if (/澳门|澳門|澳车|澳車|澳牌|身份证明局|身份證明局|交通事务局|交通事務局|横琴|橫琴|mo|macao|macau|dsat|dsi/i.test(text)) {
    JURISDICTION_HOSTS.mo.forEach((h) => picked.add(h));
  }
  if (!picked.size) return [...OFFICIAL_SEARCH_HOSTS];
  return [...picked];
}

export function isOfficialHost(hostname) {
  const host = String(hostname || '').toLowerCase().replace(/\.$/, '');
  if (!host || host.includes('..')) return false;
  return OFFICIAL_HOST_SUFFIXES.some((suffix) => host === suffix || host.endsWith(`.${suffix}`));
}

export function isUsableSecret(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (trimmed.length < 12) return false;
  if (PLACEHOLDER.test(trimmed)) return false;
  return true;
}

export function normalizeLocale(value) {
  const raw = String(value || '').trim();
  if (raw === 'zh-Hant' || raw === 'zh-HK' || raw === 'zh-TW' || raw === 'zh-hant') return 'zh-Hant';
  if (raw === 'en' || raw === 'en-US' || raw === 'en-GB') return 'en';
  return 'zh-Hans';
}

function isConfiguredValue(value, minLength) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (trimmed.length < minLength) return false;
  if (PLACEHOLDER.test(trimmed)) return false;
  return true;
}

export function loadConfig(env = {}) {
  const zhihuSecret = env.ZHIHU_ACCESS_SECRET || '';
  const llmKey = env.LLM_API_KEY || '';
  const appId = env.ZHIHU_APP_ID || env.ZHIHU_OAUTH_APP_ID || '';
  const appKey = env.ZHIHU_APP_KEY || env.ZHIHU_OAUTH_APP_KEY || '';
  const processPort = typeof process !== 'undefined' && process.env && Object.prototype.hasOwnProperty.call(process.env, 'PORT')
    ? process.env.PORT
    : undefined;
  const portRaw = Object.prototype.hasOwnProperty.call(env, 'PORT') ? env.PORT : processPort;
  const port = Number(portRaw);
  const oauthReady = isConfiguredValue(appId, 4) && isConfiguredValue(appKey, 8);
  return {
    port: Number.isInteger(port) && port > 0 && port < 65536 ? port : 9000,
    zhihuBase: (env.ZHIHU_OPENAPI_BASE_URL || 'https://developer.zhihu.com').replace(/\/$/, ''),
    zhihuSecret: zhihuSecret.trim(),
    zhihuLive: isUsableSecret(zhihuSecret),
    llmBase: (env.LLM_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, ''),
    llmKey: llmKey.trim(),
    llmModel: (env.LLM_MODEL || 'gpt-4o-mini').trim(),
    llmLive: isUsableSecret(llmKey),
    oauthAppId: oauthReady ? appId.trim() : '',
    oauthAppKey: oauthReady ? appKey.trim() : '',
    oauthEnabled: oauthReady,
    oauthRedirect: env.ZHIHU_OAUTH_REDIRECT_URI || 'http://127.0.0.1:9000/oauth/zhihu/callback',
    searchTtlMs: 10 * 60 * 1000,
    hotTtlMs: 10 * 60 * 1000,
    publishWindowMonths: 18,
  };
}

export function monthsAgoUnix(months, now = Date.now()) {
  const ms = months * 30.437 * 24 * 60 * 60 * 1000;
  return Math.floor((now - ms) / 1000);
}

export function officialFilter(hosts, sinceUnix) {
  const list = hosts.length ? hosts : OFFICIAL_SEARCH_HOSTS;
  const hostExpr = list.map((host) => `host=="${host}"`).join(' OR ');
  if (sinceUnix == null) return `(${hostExpr})`;
  return `(${hostExpr}) AND publish_time>=${sinceUnix}`;
}
