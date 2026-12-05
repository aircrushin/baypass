import { createCache, mapPool } from './cache.js';
import {
  OFFICIAL_SEARCH_HOSTS,
  isOfficialHost,
  monthsAgoUnix,
  officialFilter,
} from './config.js';
import { UpstreamError } from './errors.js';

function stripTags(value) {
  return String(value || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function asSource(item, expected) {
  const rawUrl = item && (item.Url || item.url);
  if (!rawUrl) return null;
  let url;
  try {
    url = new URL(rawUrl);
  } catch {
    return null;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
  const host = url.hostname.toLowerCase();
  const onZhihu = /(^|\.)zhihu\.com$/i.test(host);
  if (expected === 'zhihu' && !onZhihu) return null;
  if (expected === 'official' && !isOfficialHost(host)) return null;
  const edit = item.EditTime ?? item.publishedAt ?? null;
  let publishedAt = null;
  if (edit != null && edit !== '' && Number.isFinite(Number(edit))) {
    const numeric = Number(edit);
    publishedAt = numeric < 1e12 ? numeric * 1000 : numeric;
  }
  return {
    title: stripTags(item.Title || item.title || url.toString()),
    url: url.toString(),
    snippet: stripTags(item.ContentText || item.Summary || item.summary || '').slice(0, 480),
    author: stripTags(item.AuthorName || ''),
    kind: onZhihu ? 'zhihu' : 'official',
    host,
    publishedAt,
    voteUpCount: Number.isFinite(Number(item.VoteUpCount)) ? Number(item.VoteUpCount) : null,
  };
}

export function createZhihu({ config, cache = createCache(), fetchImpl = globalThis.fetch } = {}) {
  const live = Boolean(config && config.zhihuLive);

  function headers() {
    return {
      Authorization: `Bearer ${config.zhihuSecret}`,
      'X-Request-Timestamp': String(Math.floor(Date.now() / 1000)),
      'Content-Type': 'application/json',
    };
  }

  async function request(path, params) {
    if (!live) throw new UpstreamError('unconfigured', 'Zhihu Access Secret is not configured.');
    const url = new URL(path, config.zhihuBase);
    for (const [key, value] of Object.entries(params || {})) {
      if (value == null || value === '') continue;
      url.searchParams.set(key, String(value));
    }
    const cacheKey = `GET ${url.pathname}?${url.searchParams.toString()}`;
    return cache.remember(cacheKey, config.searchTtlMs, async () => {
      let response;
      try {
        response = await fetchImpl(url, {
          method: 'GET',
          headers: headers(),
          signal: AbortSignal.timeout(20000),
        });
      } catch {
        throw new UpstreamError('network', 'Zhihu Open Platform could not be reached.');
      }
      const payload = await response.json().catch(() => null);
      if (payload && payload.Code === 20001) {
        throw new UpstreamError('auth', 'Zhihu rejected the access secret.');
      }
      if (payload && payload.Code === 30001) {
        throw new UpstreamError('quota', 'Zhihu quota or rate limit was reached.');
      }
      if (!response.ok || !payload || payload.Code !== 0) {
        throw new UpstreamError('bad_response', 'Zhihu returned an unusable payload.');
      }
      return payload.Data;
    });
  }

  async function searchZhihu(query, count = 5) {
    const data = await request('/api/v1/content/zhihu_search', { Query: query, Count: count });
    return (data?.Items || []).map((item) => asSource(item, 'zhihu')).filter(Boolean);
  }

  async function searchOfficial(query, count = 5, hostsList = OFFICIAL_SEARCH_HOSTS) {
    const since = monthsAgoUnix(config.publishWindowMonths || 18);
    const activeHosts = Array.isArray(hostsList) && hostsList.length ? hostsList : OFFICIAL_SEARCH_HOSTS;
    const groups = [];
    for (let i = 0; i < activeHosts.length; i += 4) {
      groups.push(activeHosts.slice(i, i + 4));
    }
    const parts = await Promise.all(groups.map(async (hosts) => {
      try {
        const data = await request('/api/v1/content/global_search', {
          Query: query,
          Count: count,
          SearchDB: 'all',
          Filter: officialFilter(hosts, since),
        });
        return (data?.Items || []).map((item) => asSource(item, 'official')).filter(Boolean);
      } catch (error) {
        if (error.kind === 'auth' || error.kind === 'quota') throw error;
        return [];
      }
    }));
    return parts.flat();
  }

  async function searchBundle(questions, { officialHosts } = {}) {
    const jobs = [];
    for (const question of (questions || []).slice(0, 4)) {
      const words = [question.question, ...(question.keywords || [])]
        .map((part) => String(part || '').trim())
        .filter(Boolean);
      const query = words.join(' ').slice(0, 180);
      if (!query) continue;
      jobs.push(() => searchZhihu(query).catch(passNetwork));
      jobs.push(() => searchOfficial(query, 5, officialHosts).catch(passNetwork));
    }
    const parts = await mapPool(jobs, 4);
    return parts.flat();
  }

  function passNetwork(error) {
    if (error.kind === 'auth' || error.kind === 'quota') throw error;
    return [];
  }

  async function hotList(limit = 30) {
    const data = await request('/api/v1/content/hot_list', { Limit: limit });
    return (data?.Items || []).map((item) => asSource({
      Title: item.Title,
      Url: item.Url,
      ContentText: item.Summary,
    }, 'zhihu')).filter(Boolean);
  }

  async function answers(questionUrl, offset = 0, limit = 10) {
    const data = await request('/api/v1/content/question_answers', {
      QuestionUrl: questionUrl,
      Offset: offset,
      Limit: limit,
    });
    return {
      items: (data?.Items || []).map((item) => ({
        contentType: item.ContentType || '',
        url: item.Url || '',
        summary: stripTags(item.Summary || ''),
      })).filter((item) => item.url),
      paging: data?.Paging || { IsEnd: true },
    };
  }

  async function recommend(query, count = 5) {
    const params = { Count: count };
    if (query) params.Query = query;
    const data = await request('/api/v1/user/question_recommendations', params);
    return (data?.Items || []).map((item) => ({
      title: stripTags(item.Title || ''),
      url: item.Url || '',
    })).filter((item) => item.url && item.title);
  }

  async function quota(apiIds) {
    const data = await request('/api/v1/quota', apiIds ? { APIIDs: apiIds } : {});
    const rows = Array.isArray(data) ? data : [];
    return rows.map((row) => ({
      id: row.APIID,
      name: row.APIName,
      total: row.TotalQuota,
      used: row.TotalUsed,
      remaining: row.RemainingQuota,
    }));
  }

  async function zhida(messages, { model = 'zhida-fast-1p5', stream = true, onChunk } = {}) {
    if (!live) throw new UpstreamError('unconfigured', 'Zhihu Access Secret is not configured.');
    let response;
    try {
      response = await fetchImpl(`${config.zhihuBase}/v1/chat/completions`, {
        method: 'POST',
        headers: headers(),
        body: JSON.stringify({ model, messages, stream }),
        signal: AbortSignal.timeout(40000),
      });
    } catch {
      throw new UpstreamError('network', 'Zhida could not be reached.');
    }
    if (response.status === 401 || response.status === 403) {
      throw new UpstreamError('auth', 'Zhihu rejected the access secret.');
    }
    if (!response.ok) {
      const payload = await response.json().catch(() => null);
      if (payload && payload.error && /quota|rate/i.test(payload.error.message || '')) {
        throw new UpstreamError('quota', 'Zhida quota or rate limit was reached.');
      }
      throw new UpstreamError('bad_response', 'Zhida returned an unusable response.');
    }
    if (!stream) {
      const payload = await response.json();
      return payload?.choices?.[0]?.message?.content || '';
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let text = '';
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith('data:')) continue;
        const data = trimmed.slice(5).trim();
        if (!data || data === '[DONE]') continue;
        try {
          const json = JSON.parse(data);
          const delta = json.choices?.[0]?.delta?.content || '';
          if (delta) {
            text += delta;
            if (onChunk) onChunk(delta);
          }
        } catch {
          // ignore keep-alives and partial frames
        }
      }
    }
    return text;
  }

  return {
    live,
    searchZhihu,
    searchOfficial,
    searchBundle,
    hotList,
    answers,
    recommend,
    quota,
    zhida,
  };
}
