import { HOT_BAY_SAMPLES, localizeFixture, matchFixture, textOf } from './fixtures.js';
import { normalizeLocale } from './config.js';

const SAMPLE = {
  'zh-Hans': '没有配置可用的知乎 Access Secret 和模型密钥，所以这是内置示例路线，不是一次真实检索。来源链接指向公开的政府页面或知乎搜索页，费用和材料清单没有编造。',
  'zh-Hant': '沒有配置可用的知乎 Access Secret 和模型金鑰，所以這是內置示例路線，不是一次真實檢索。來源連結指向公開的政府頁面或知乎搜尋頁，費用和材料清單沒有編造。',
  en: 'No usable Zhihu access secret or model key is configured, so this is a built-in sample roadmap, not a live search. Links point at public government pages or a Zhihu search. Fees and document lists are not invented.',
};

const LOOSE = {
  'zh-Hans': '示例库里没有贴近这件事的样本，因此只给出香港、广东、澳门三个政府入口。配好密钥后会改走真实检索。',
  'zh-Hant': '示例庫裡沒有貼近這件事的樣本，因此只給出香港、廣東、澳門三個政府入口。配好金鑰後會改走真實檢索。',
  en: 'The sample set has no close match, so only the Hong Kong, Guangdong, and Macao government entrances are shown. A real search runs after keys are set.',
};

const NO_ZHIHU = {
  'zh-Hans': '还没有可用的知乎 Access Secret，不能检索官网和知乎。模型不会被用来编一条没有来源的路线。',
  'zh-Hant': '還沒有可用的知乎 Access Secret，不能檢索官網和知乎。模型不會被用來編一條沒有來源的路線。',
  en: 'There is no usable Zhihu access secret, so official sites and Zhihu were not searched. The model is not asked to invent an unsourced roadmap.',
};

const NO_LLM = {
  'zh-Hans': '检索到了来源，但没有可用的模型密钥，所以没有整理成步骤。下面是来源卡片。',
  'zh-Hant': '檢索到了來源，但沒有可用的模型金鑰，所以沒有整理成步驟。下面是來源卡片。',
  en: 'Sources were retrieved, but no model key is configured, so they were not rewritten into steps. The source cards are below.',
};

const LLM_FAILED = {
  'zh-Hans': '来源已经检索到，但整理路线的模型调用失败。未生成无出处的步骤。',
  'zh-Hant': '來源已經檢索到，但整理路線的模型呼叫失敗。未生成無出處的步驟。',
  en: 'Sources were retrieved, but the model call that writes the roadmap failed. No unsourced steps were added.',
};

const EMPTY = {
  'zh-Hans': '官网白名单和知乎都没有返回可用结果。',
  'zh-Hant': '官網白名單和知乎都沒有返回可用結果。',
  en: 'The official-domain search and Zhihu search both returned nothing usable.',
};

const SEARCH_FAILED = {
  'zh-Hans': '检索没有完成。请稍后再试。',
  'zh-Hant': '檢索沒有完成。請稍後再試。',
  en: 'Search did not finish. Try again shortly.',
};

export function degradedCopy(locale, code) {
  const table = {
    sample: SAMPLE,
    loose: LOOSE,
    'no-zhihu': NO_ZHIHU,
    'no-llm': NO_LLM,
    'llm-failed': LLM_FAILED,
    empty: EMPTY,
    'search-failed': SEARCH_FAILED,
  };
  const loc = normalizeLocale(locale);
  return (table[code] || SAMPLE)[loc];
}

export function mockPlan({ identity, matter, locale }) {
  const loc = normalizeLocale(locale);
  const { fixture, loose } = matchFixture(identity, matter);
  const local = localizeFixture(fixture, loc);
  return {
    fixtureId: fixture.id,
    loose,
    subquestions: local.subquestions,
    sources: local.sources,
    draft: {
      title: local.title,
      steps: local.steps,
      conflicts: local.conflicts,
    },
    degradedMessage: degradedCopy(loc, loose ? 'loose' : 'sample'),
  };
}

export function mockAsk({ question, roadmap, locale }) {
  const loc = normalizeLocale(locale);
  const sources = roadmap?.sources || [];
  const tokens = String(question || '').toLowerCase().split(/\s+/).filter((token) => token.length > 1);
  const ranked = sources
    .map((source) => {
      const hay = `${source.title} ${source.snippet || ''}`.toLowerCase();
      const score = tokens.reduce((sum, token) => sum + (hay.includes(token) ? 1 : 0), 0);
      return { source, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.source);
  const picked = ranked.length ? ranked : sources.slice(0, 3);
  const lines = {
    'zh-Hans': '这个问题只根据已经检索到的来源回答。请直接打开这些页面，示例模式不补充页面上没有的费用或材料：',
    'zh-Hant': '這個問題只根據已經檢索到的來源回答。請直接打開這些頁面，示例模式不補充頁面上沒有的費用或材料：',
    en: 'This follow-up uses only sources already retrieved. Open these pages. Sample mode does not add fees or documents that are not on them:',
  };
  const answer = `${lines[loc]}\n${picked.map((source) => `· ${source.title} ${source.url}`).join('\n')}`;
  return {
    mode: 'mock',
    deep: false,
    answer,
    citations: picked.map((source) => source.url),
    degradedMessage: degradedCopy(loc, 'sample'),
  };
}

export function mockQuestions(query, locale = 'zh-Hans') {
  const loc = normalizeLocale(locale);
  const { fixture } = matchFixture('', query || '');
  const local = localizeFixture(fixture, loc);
  return (local.subquestions || []).slice(0, 5).map((item) => ({
    title: item.question,
    url: `https://www.zhihu.com/search?type=content&q=${encodeURIComponent(item.question)}`,
  }));
}

const BAY = /香港|深圳|澳门|澳門|灣區|湾区|跨境|港澳|前海|横琴|珠海|广州|廣州|Hong Kong|Shenzhen|Macao|Macau|Qianhai|Guangzhou|Greater Bay/i;

export function filterBayHot(items) {
  return (items || []).filter((item) => BAY.test(`${item.title || ''} ${item.snippet || ''}`));
}

export function mockHotBay(locale = 'zh-Hans') {
  const loc = normalizeLocale(locale);
  return HOT_BAY_SAMPLES.map((item) => ({
    ...item,
    title: textOf(item.title, loc),
    snippet: '',
  }));
}
