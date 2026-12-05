import { UpstreamError } from './errors.js';
import { hostJurisdiction, normalizeCorridor, normalizeLocale } from './config.js';

const CORRIDOR_TEXT = {
  'hk-gd': 'Hong Kong -> Guangdong / Shenzhen',
  'gd-hk': 'Mainland / Guangdong -> Hong Kong',
  'mo-gd': 'Macao -> Guangdong / Hengqin',
  'hk-mo': 'Hong Kong <-> Macao',
};

function formatSourceDate(publishedAt) {
  if (publishedAt == null || publishedAt === '') return 'unknown';
  let ms = typeof publishedAt === 'number' ? publishedAt : Date.parse(publishedAt);
  if (!Number.isFinite(ms)) return 'unknown';
  if (ms < 1e12) ms *= 1000;
  const d = new Date(ms);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
}

export function parseJsonLoose(input) {
  if (input && typeof input === 'object') return input;
  let text = String(input ?? '').trim();
  if (!text) throw new UpstreamError('bad_response', 'Model returned an empty body.');
  text = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '');
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start >= 0 && end > start) text = text.slice(start, end + 1);
  text = text.replace(/,\s*([}\]])/g, '$1');
  try {
    return JSON.parse(text);
  } catch {
    throw new UpstreamError('bad_response', 'Model did not return JSON.');
  }
}

function messageText(payload) {
  const choice = payload && payload.choices && payload.choices[0];
  if (!choice) return '';
  const message = choice.message || choice.delta || {};
  return message.content || '';
}

export function createLlm({ config, fetchImpl = globalThis.fetch } = {}) {
  const live = Boolean(config && config.llmLive);

  async function complete(messages, { json = false, maxTokens } = {}) {
    if (!live) throw new UpstreamError('unconfigured', 'LLM key is not configured.');
    const body = {
      model: config.llmModel,
      messages,
      temperature: 0.2,
    };
    if (typeof maxTokens === 'number' && maxTokens > 0) body.max_tokens = maxTokens;
    if (json) body.response_format = { type: 'json_object' };
    const run = async (payload) => {
      let response;
      try {
        response = await fetchImpl(`${config.llmBase}/chat/completions`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${config.llmKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(30000),
        });
      } catch {
        throw new UpstreamError('network', 'The model endpoint could not be reached.');
      }
      const raw = await response.text();
      if (response.status === 401 || response.status === 403) {
        throw new UpstreamError('auth', 'The model endpoint rejected the API key.');
      }
      return { response, raw };
    };

    let { response, raw } = await run(body);
    if (!response.ok && json && response.status === 400) {
      delete body.response_format;
      ({ response, raw } = await run(body));
    }
    if (!response.ok) {
      throw new UpstreamError('bad_response', `Model endpoint returned HTTP ${response.status}.`);
    }
    let payload;
    try {
      payload = JSON.parse(raw);
    } catch {
      throw new UpstreamError('bad_response', 'Model endpoint did not return JSON.');
    }
    return messageText(payload);
  }

  return {
    live,
    parseJsonLoose,
    async chat(messages) {
      return complete(messages, { json: false });
    },
    async decompose({ identity, matter, locale, corridor = 'auto' }) {
      const loc = normalizeLocale(locale);
      const route = CORRIDOR_TEXT[normalizeCorridor(corridor)] || 'auto-detect from matter';
      const content = await complete([
        {
          role: 'system',
          content: [
            'Split one Greater Bay Area life or admin matter into search questions.',
            'Return JSON only: {"subquestions":[{"question":"...","keywords":["..."]}]}',
            'Produce 3 to 4 crisp, high-signal items covering responsible official desk(s) and real-world community experience.',
            'Keywords should be concise terms an official portal or Zhihu post would use.',
            'Do not invent fees, documents, URLs, or quotations.',
            `Write questions in ${loc}.`,
          ].join(' '),
        },
        {
          role: 'user',
          content: `Identity: ${identity}\nCorridor: ${route}\nMatter: ${matter}`,
        },
      ], { json: true, maxTokens: 320 });
      const parsed = parseJsonLoose(content);
      const list = Array.isArray(parsed.subquestions) ? parsed.subquestions : parsed.questions;
      return Array.isArray(list) ? list : [];
    },
    async synthesize({ identity, matter, locale, corridor = 'auto', subquestions, sources }) {
      const loc = normalizeLocale(locale);
      const route = CORRIDOR_TEXT[normalizeCorridor(corridor)] || 'auto-detect';
      const catalog = (sources || []).slice(0, 18).map((source, index) => {
        const region = source.jurisdiction || hostJurisdiction(source.host);
        const date = formatSourceDate(source.publishedAt);
        const extra = [
          source.kind,
          region,
          `date:${date}`,
          source.author ? `author:${source.author}` : '',
          typeof source.voteUpCount === 'number' && source.voteUpCount > 0 ? `votes:${source.voteUpCount}` : '',
        ].filter(Boolean).join(', ');
        return `[${index + 1}] ${source.url} | ${source.title} | (${extra}) | ${(source.snippet || '').slice(0, 260)}`;
      }).join('\n');
      const content = await complete([
        {
          role: 'system',
          content: [
            'Write a concise, actionable Greater Bay Area sourced roadmap as JSON.',
            'Every factual claim must copy sourceUrl exactly from the numbered list.',
            'Produce 3 to 5 clear steps in execution order.',
            'Dual-track rule: pair official portal rules (kind=official) with practical real-world tips or caveats from Zhihu sources (kind=zhihu) whenever Zhihu sources are present in the list.',
            'Materials/Cost/Time rule: whenever a retrieved snippet explicitly names a required document, fee, or processing time, extract it into materials/cost/time with that exact sourceUrl; otherwise leave materials=[] and cost/time=null.',
            'Conflicts rule: whenever two sources cover different jurisdictions/desks (e.g. HK vs GD vs MO) or an older Zhihu post differs from an official page, add a conflict object with 2 positions citing exact sourceUrls.',
            'Do not invent quotations or numbers.',
            'Shape: {"title":"","steps":[{"title":"","claims":[{"text":"","sourceUrl":""}],"materials":[{"name":"","sourceUrl":""}],"cost":{"text":"","sourceUrl":""}|null,"time":{"text":"","sourceUrl":""}|null}],"conflicts":[{"topic":"","note":"","positions":[{"text":"","sourceUrl":""}]}]}',
            `Write human-readable text in ${loc}.`,
          ].join(' '),
        },
        {
          role: 'user',
          content: `Identity: ${identity}\nCorridor: ${route}\nMatter: ${matter}\nQuestions: ${JSON.stringify(subquestions)}\nSources:\n${catalog}`,
        },
      ], { json: true, maxTokens: 1400 });
      return parseJsonLoose(content);
    },
    async answerFromContext({ question, locale, sources }) {
      const loc = normalizeLocale(locale);
      const catalog = sources.map((source) => `${source.url} | ${source.title} | ${source.snippet || ''}`).join('\n');
      const content = await complete([
        {
          role: 'system',
          content: [
            'Answer only from the listed sources.',
            'Return JSON: {"answer":"...","citations":["url"]}.',
            'citations must be exact URLs from the list. If the sources do not answer the question, say so in answer and return an empty citations array.',
            `Write the answer in ${loc}.`,
          ].join(' '),
        },
        { role: 'user', content: `Question: ${question}\nSources:\n${catalog}` },
      ], { json: true, maxTokens: 450 });
      return parseJsonLoose(content);
    },
  };
}
