import { hostJurisdiction, isOfficialHost, normalizeLocale } from './config.js';

const DISCLAIMER = {
  'zh-Hans': '只保留能对上本次检索来源的句子。这不是法律意见，办理前以受理机关页面的最新文本为准。',
  'zh-Hant': '只保留能對上本次檢索來源的句子。這不是法律意見，辦理前以受理機關頁面的最新文本為準。',
  en: 'Only sentences tied to a source from this search are kept. This is not legal advice. Check the responsible office before you act.',
};

export function canonicalUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  let url;
  try {
    url = new URL(value.trim());
  } catch {
    return null;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
  url.hash = '';
  if (url.pathname.length > 1) url.pathname = url.pathname.replace(/\/+$/, '');
  return url.toString();
}

export function freshnessOf(publishedAt, now = Date.now()) {
  if (publishedAt == null || publishedAt === '') return 'unknown';
  let time = typeof publishedAt === 'number' ? publishedAt : Date.parse(publishedAt);
  if (!Number.isFinite(time)) return 'unknown';
  if (time < 1e12) time *= 1000;
  if (time > now + 24 * 60 * 60 * 1000) return 'unknown';
  const months = (now - time) / (30.437 * 24 * 60 * 60 * 1000);
  return months > 18 ? 'stale' : 'fresh';
}

export function summarizeFreshness(sources, now = Date.now()) {
  const counts = { fresh: 0, stale: 0, unknown: 0 };
  for (const source of sources) counts[freshnessOf(source.publishedAt, now)] += 1;
  let status = 'unknown';
  if (counts.stale > 0) status = 'stale';
  else if (counts.fresh > 0) status = 'fresh';
  return { status, windowMonths: 18, ...counts };
}

function cleanText(value) {
  return String(value || '').replace(/\s+/g, ' ').trim();
}

export function validateRoadmap(draft, sources, meta = {}) {
  const locale = normalizeLocale(meta.locale);
  const allowed = new Map();
  for (const source of sources || []) {
    const url = canonicalUrl(source.url);
    if (!url) continue;
    let host = source.host;
    try {
      host = new URL(url).hostname;
    } catch {
      continue;
    }
    const onZhihu = /(^|\.)zhihu\.com$/i.test(host);
    let kind = null;
    if (onZhihu) kind = 'zhihu';
    else if (isOfficialHost(host)) kind = 'official';
    if (!kind) continue;
    allowed.set(url, {
      url,
      title: cleanText(source.title) || url,
      snippet: cleanText(source.snippet || ''),
      kind,
      host,
      jurisdiction: hostJurisdiction(host),
      author: cleanText(source.author || ''),
      publishedAt: source.publishedAt ?? null,
      freshness: freshnessOf(source.publishedAt),
      voteUpCount: source.voteUpCount ?? null,
    });
  }

  const dropped = [];
  const keep = (text, sourceUrl, where) => {
    const claim = cleanText(text);
    if (!claim) return null;
    const url = canonicalUrl(sourceUrl);
    if (!url || !allowed.has(url)) {
      dropped.push({ text: claim, where, reason: url ? 'source_not_retrieved' : 'missing_source' });
      return null;
    }
    return { text: claim, sourceUrl: url };
  };

  const steps = [];
  for (const step of Array.isArray(draft?.steps) ? draft.steps : []) {
    const claims = (step.claims || [])
      .map((claim, index) => keep(claim.text, claim.sourceUrl, `step[${steps.length}].claims[${index}]`))
      .filter(Boolean);
    const materials = (step.materials || [])
      .map((item, index) => {
        const kept = keep(item.name || item.text, item.sourceUrl, `step[${steps.length}].materials[${index}]`);
        return kept ? { name: kept.text, sourceUrl: kept.sourceUrl } : null;
      })
      .filter(Boolean);
    const cost = step.cost ? keep(step.cost.text, step.cost.sourceUrl, `step[${steps.length}].cost`) : null;
    const time = step.time ? keep(step.time.text, step.time.sourceUrl, `step[${steps.length}].time`) : null;
    if (!claims.length && !materials.length && !cost && !time) continue;
    const urls = [...new Set(
      [...claims, ...materials, cost, time].filter(Boolean).map((item) => item.sourceUrl),
    )];
    const basis = urls.map((url) => {
      const source = allowed.get(url);
      return {
        title: source.title,
        url,
        kind: source.kind,
        host: source.host,
        jurisdiction: source.jurisdiction,
        author: source.author,
        voteUpCount: source.voteUpCount,
        publishedAt: source.publishedAt,
        freshness: source.freshness,
        snippet: source.snippet,
      };
    });
    const jurisdictions = [...new Set(
      basis.map((item) => item.jurisdiction).filter((j) => j === 'hk' || j === 'gd' || j === 'mo' || j === 'cn'),
    )];
    steps.push({
      order: steps.length + 1,
      title: cleanText(step.title) || claims[0]?.text || materials[0]?.name || '步骤',
      claims,
      materials,
      cost: cost ? { text: cost.text, sourceUrl: cost.sourceUrl } : null,
      time: time ? { text: time.text, sourceUrl: time.sourceUrl } : null,
      jurisdictions,
      basis,
    });
  }

  const conflicts = [];
  for (const conflict of Array.isArray(draft?.conflicts) ? draft.conflicts : []) {
    const positions = (conflict.positions || [])
      .map((position, index) => keep(position.text, position.sourceUrl, `conflict.positions[${index}]`))
      .filter(Boolean);
    if (positions.length < 2) {
      for (const position of positions) {
        dropped.push({ text: position.text, where: 'conflict', reason: 'conflict_needs_two_sources' });
      }
      continue;
    }
    conflicts.push({
      topic: cleanText(conflict.topic) || (locale === 'en' ? 'Cross-check' : '需要对照'),
      note: cleanText(conflict.note).slice(0, 240),
      positions,
    });
  }

  const sourceList = [...allowed.values()];
  const staleWarnings = sourceList
    .filter((source) => source.kind === 'zhihu' && source.freshness === 'stale')
    .map((source) => ({
      title: source.title,
      url: source.url,
      author: source.author,
      publishedAt: source.publishedAt,
    }));
  const emptyCopy = {
    'zh-Hans': '没有留下带出处的步骤。可能是检索为空，或模型写的句子对不上来源，已被丢掉。',
    'zh-Hant': '沒有留下帶出處的步驟。可能是檢索為空，或模型寫的句子對不上來源，已被丟掉。',
    en: 'No sourced steps remain. Search was empty, or sentences that did not match a retrieved URL were dropped.',
  };

  return {
    title: cleanText(draft?.title) || cleanText(meta.matter).slice(0, 80) || 'BayPass',
    locale,
    identity: cleanText(meta.identity),
    matter: cleanText(meta.matter),
    mode: meta.mode || 'live',
    degradedMessage: meta.degradedMessage || (steps.length ? null : emptyCopy[locale]),
    disclaimer: DISCLAIMER[locale],
    freshness: summarizeFreshness(sourceList),
    conflicts,
    staleWarnings,
    steps,
    sources: sourceList,
    droppedClaims: dropped,
  };
}
