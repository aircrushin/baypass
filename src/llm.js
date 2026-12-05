import { UpstreamError } from './errors.js';
import { normalizeLocale } from './config.js';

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

  async function complete(messages, { json = false } = {}) {
    if (!live) throw new UpstreamError('unconfigured', 'LLM key is not configured.');
    const body = {
      model: config.llmModel,
      messages,
      temperature: 0.2,
    };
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
    async decompose({ identity, matter, locale }) {
      const loc = normalizeLocale(locale);
      const content = await complete([
        {
          role: 'system',
          content: [
            'Split one Greater Bay Area life or admin matter into search questions.',
            'Return JSON only: {"subquestions":[{"question":"...","keywords":["..."]}]}',
            'Produce 3 to 6 items. Keywords should be terms an official site or a Zhihu post would use.',
            'Do not invent fees, documents, URLs, or quotations.',
            `Write questions in ${loc}.`,
          ].join(' '),
        },
        {
          role: 'user',
          content: `Identity: ${identity}\nMatter: ${matter}`,
        },
      ], { json: true });
      const parsed = parseJsonLoose(content);
      const list = Array.isArray(parsed.subquestions) ? parsed.subquestions : parsed.questions;
      return Array.isArray(list) ? list : [];
    },
    async synthesize({ identity, matter, locale, subquestions, sources }) {
      const loc = normalizeLocale(locale);
      const catalog = sources.map((source, index) => (
        `[${index + 1}] ${source.url} | ${source.title} | ${source.kind} | ${source.snippet || ''}`
      )).join('\n');
      const content = await complete([
        {
          role: 'system',
          content: [
            'Write a sourced roadmap as JSON.',
            'Every factual claim must copy sourceUrl exactly from the numbered list.',
            'If a fee, duration, or document is not in a source, omit it (use null or an empty array).',
            'Do not invent quotations or numbers.',
            'Shape: {"title":"","steps":[{"title":"","claims":[{"text":"","sourceUrl":""}],"materials":[{"name":"","sourceUrl":""}],"cost":null,"time":null}],"conflicts":[{"topic":"","note":"","positions":[{"text":"","sourceUrl":""}]}]}',
            `Write human-readable text in ${loc}.`,
          ].join(' '),
        },
        {
          role: 'user',
          content: `Identity: ${identity}\nMatter: ${matter}\nQuestions: ${JSON.stringify(subquestions)}\nSources:\n${catalog}`,
        },
      ], { json: true });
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
      ], { json: true });
      return parseJsonLoose(content);
    },
  };
}
