import { normalizeCorridor, normalizeLocale, selectOfficialHosts } from './config.js';
import { degradedCopy, mockAsk, mockPlan } from './mock.js';
import { canonicalUrl, validateRoadmap } from './validate.js';

export function clampQuestions(items, matter, identity) {
  const clean = (Array.isArray(items) ? items : [])
    .map((item) => ({
      question: String(item?.question || item?.q || '').trim(),
      keywords: Array.isArray(item?.keywords)
        ? item.keywords.map((keyword) => String(keyword).trim()).filter(Boolean).slice(0, 6)
        : [],
    }))
    .filter((item) => item.question);
  const seed = String(matter || '').trim();
  const who = String(identity || '').trim();
  while (clean.length < 3) {
    const fillers = [
      { question: seed || who || '大湾区办事', keywords: [who].filter(Boolean) },
      { question: `${seed} 官网`, keywords: ['gov.hk', 'gd.gov.cn', 'gov.mo'] },
      { question: `${seed} 知乎`, keywords: ['知乎'] },
    ];
    const next = fillers[clean.length] || fillers[2];
    if (!clean.some((item) => item.question === next.question)) clean.push(next);
    else clean.push({ question: `${next.question} ${clean.length + 1}`, keywords: next.keywords });
  }
  return clean.slice(0, 6);
}

export function dedupeSources(sources) {
  const seen = new Set();
  const out = [];
  for (const source of sources || []) {
    const url = canonicalUrl(source.url);
    if (!url || seen.has(url)) continue;
    seen.add(url);
    out.push({ ...source, url });
  }
  return out;
}

export async function runPlan({ identity, matter, locale, corridor = 'auto', llm, zhihu, onEvent = () => {} }) {
  const loc = normalizeLocale(locale);
  const who = String(identity || '').trim();
  const text = String(matter || '').trim();
  const route = normalizeCorridor(corridor);
  const meta = { identity: who, matter: text, locale: loc, corridor: route };
  onEvent('status', { phase: 'decompose' });

  if (!llm.live && !zhihu.live) {
    const sample = mockPlan({ identity: who, matter: text, locale: loc });
    const subquestions = clampQuestions(sample.subquestions, text, who);
    onEvent('subquestions', { items: subquestions });
    onEvent('status', { phase: 'search' });
    onEvent('sources', { count: sample.sources.length, items: sample.sources });
    onEvent('status', { phase: 'validate' });
    return {
      subquestions,
      sources: sample.sources,
      roadmap: validateRoadmap(sample.draft, sample.sources, {
        ...meta,
        mode: 'mock',
        degradedMessage: sample.degradedMessage,
      }),
    };
  }

  if (!zhihu.live) {
    return {
      subquestions: [],
      sources: [],
      roadmap: validateRoadmap({ title: text, steps: [], conflicts: [] }, [], {
        ...meta,
        mode: 'partial',
        degradedMessage: degradedCopy(loc, 'no-zhihu'),
      }),
    };
  }

  let decomposed = [];
  if (llm.live) {
    try {
      decomposed = await llm.decompose({ identity: who, matter: text, locale: loc, corridor: route });
    } catch (error) {
      if (error.kind === 'auth') throw error;
      decomposed = [];
    }
  }
  const subquestions = clampQuestions(decomposed, text, who);
  onEvent('subquestions', { items: subquestions });
  onEvent('status', { phase: 'search' });
  let sources = [];
  let searchFailed = false;
  try {
    const officialHosts = selectOfficialHosts({ identity: who, matter: text, corridor: route, subquestions });
    sources = dedupeSources(await zhihu.searchBundle(subquestions, { officialHosts }));
  } catch (error) {
    if (error.kind === 'auth' || error.kind === 'quota') throw error;
    searchFailed = true;
    sources = [];
  }
  onEvent('sources', { count: sources.length, items: sources });
  onEvent('status', { phase: 'synthesize' });

  if (!sources.length) {
    return {
      subquestions,
      sources,
      roadmap: validateRoadmap({ title: text, steps: [], conflicts: [] }, [], {
        ...meta,
        mode: llm.live ? 'live' : 'partial',
        degradedMessage: degradedCopy(loc, searchFailed ? 'search-failed' : 'empty'),
      }),
    };
  }

  if (!llm.live) {
    return {
      subquestions,
      sources,
      roadmap: validateRoadmap({ title: text, steps: [], conflicts: [] }, sources, {
        ...meta,
        mode: 'partial',
        degradedMessage: degradedCopy(loc, 'no-llm'),
      }),
    };
  }

  try {
    const draft = await llm.synthesize({
      identity: who,
      matter: text,
      locale: loc,
      corridor: route,
      subquestions,
      sources,
    });
    onEvent('status', { phase: 'validate' });
    return {
      subquestions,
      sources,
      roadmap: validateRoadmap(draft, sources, { ...meta, mode: 'live', degradedMessage: null }),
    };
  } catch (error) {
    if (error.kind === 'auth') throw error;
    return {
      subquestions,
      sources,
      roadmap: validateRoadmap({ title: text, steps: [], conflicts: [] }, sources, {
        ...meta,
        mode: 'partial',
        degradedMessage: degradedCopy(loc, 'llm-failed'),
      }),
    };
  }
}

export async function runAsk({ question, roadmap, deep, locale, llm, zhihu }) {
  const loc = normalizeLocale(locale);
  const sources = roadmap?.sources || [];
  if (!sources.length) {
    return {
      mode: 'partial',
      deep: false,
      answer: null,
      citations: [],
      degradedMessage: degradedCopy(loc, 'empty'),
    };
  }
  const useZhida = Boolean(deep && zhihu.live);
  if (useZhida) {
    const text = await zhihu.zhida(
      [{ role: 'user', content: `${question}\n\n已有来源仅供对照，不要编造链接。` }],
      { model: 'zhida-fast-1p5', stream: true },
    );
    return {
      mode: 'live',
      deep: true,
      answer: text,
      citations: sources.map((source) => source.url).slice(0, 6),
      degradedMessage: loc === 'en'
        ? 'This follow-up used one Zhida call. Treat it as model text and check the retrieved pages.'
        : '这次追问用了一次知乎直答。把它当成模型文字，并回看来源页面。',
    };
  }
  if (!llm.live) return mockAsk({ question, roadmap, locale: loc });
  const parsed = await llm.answerFromContext({ question, locale: loc, sources });
  const allowed = new Set(sources.map((source) => canonicalUrl(source.url)).filter(Boolean));
  const citations = (Array.isArray(parsed.citations) ? parsed.citations : [])
    .map((url) => canonicalUrl(url))
    .filter((url) => url && allowed.has(url));
  return {
    mode: 'live',
    deep: false,
    answer: typeof parsed.answer === 'string' ? parsed.answer : '',
    citations,
    degradedMessage: null,
  };
}
