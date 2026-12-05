export class UpstreamError extends Error {
  constructor(kind, message) {
    super(message);
    this.name = 'UpstreamError';
    this.kind = kind;
  }
}

export function publicError(err, locale = 'zh-Hans') {
  const kind = err && err.kind ? err.kind : 'internal';
  const copy = {
    auth: {
      'zh-Hans': '知乎拒绝了访问凭证。请核对环境变量里的 Access Secret。密钥不会出现在页面上。',
      'zh-Hant': '知乎拒絕了存取憑證。請核對環境變數裡的 Access Secret。金鑰不會出現在頁面上。',
      en: 'Zhihu rejected the access secret. Check the environment variable. The secret is never shown on the page.',
    },
    quota: {
      'zh-Hans': '知乎开放平台今日额度已用完或触发了频率限制。请稍后再试，或在个人中心查看用量。',
      'zh-Hant': '知乎開放平台今日額度已用完或觸發了頻率限制。請稍後再試，或在個人中心查看用量。',
      en: 'The Zhihu Open Platform daily quota is exhausted or the rate limit tripped. Try later, or check usage in the developer console.',
    },
    network: {
      'zh-Hans': '暂时连不上知乎开放平台。请稍后再试。',
      'zh-Hant': '暫時連不上知乎開放平台。請稍後再試。',
      en: 'The Zhihu Open Platform could not be reached. Try again shortly.',
    },
    bad_response: {
      'zh-Hans': '知乎开放平台返回了无法使用的响应。',
      'zh-Hant': '知乎開放平台返回了無法使用的回應。',
      en: 'The Zhihu Open Platform returned a response this app could not use.',
    },
    unconfigured: {
      'zh-Hans': '没有可用的密钥，已停止调用真实接口。',
      'zh-Hant': '沒有可用的金鑰，已停止呼叫真實介面。',
      en: 'No usable key is configured, so live APIs were not called.',
    },
    internal: {
      'zh-Hans': '服务暂时处理不了这个请求。',
      'zh-Hant': '服務暫時處理不了這個請求。',
      en: 'The service could not finish this request.',
    },
  };
  const table = copy[kind] || copy.internal;
  return { error: kind, message: table[locale] || table['zh-Hans'] };
}
