import assert from 'node:assert/strict';
import test from 'node:test';
import { getHandle, envFromBindings, readPublicAsset } from '../deploy/cloudflare/worker.js';
import { serveToFetch } from '../deploy/cloudflare/http-shim.js';
import { publicRelPath } from '../src/handler.js';

function events(raw) {
  return raw.split('\n\n').filter(Boolean).map((block) => {
    let event = 'message';
    const data = [];
    for (const line of block.split('\n')) {
      if (line.startsWith('event:')) event = line.slice(6).trim();
      else if (line.startsWith('data:')) data.push(line.slice(5).trim());
    }
    return { event, data: data.length ? JSON.parse(data.join('\n')) : null };
  });
}

test('publicRelPath rejects traversal and empty segments', () => {
  assert.equal(publicRelPath('/'), 'index.html');
  assert.equal(publicRelPath('/app.js'), 'app.js');
  assert.equal(publicRelPath('/foo/../app.js'), null);
  assert.equal(publicRelPath('//etc/passwd'), 'etc/passwd');
  assert.equal(publicRelPath('/..'), null);
});

test('envFromBindings copies known keys only and never invents values', () => {
  const env = envFromBindings({
    ZHIHU_ACCESS_SECRET: '',
    LLM_MODEL: 'gpt-4o-mini',
    PORT: '9000',
    UNRELATED: 'nope',
  });
  assert.equal(Object.prototype.hasOwnProperty.call(env, 'ZHIHU_ACCESS_SECRET'), false);
  assert.equal(env.LLM_MODEL, 'gpt-4o-mini');
  assert.equal(Object.prototype.hasOwnProperty.call(env, 'PORT'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(env, 'UNRELATED'), false);
});

test('fetch adapter serves the product page and mock health', async () => {
  const handle = getHandle({});
  const page = await serveToFetch(handle, new Request('https://example.test/'));
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.match(html, /双城通|BayPass/);
  const asset = await readPublicAsset('index.html');
  assert.equal(asset.type, 'text/html; charset=utf-8');

  const health = await serveToFetch(handle, new Request('https://example.test/api/health'));
  const body = await health.json();
  assert.equal(body.ok, true);
  assert.equal(body.zhihu, 'mock');
  assert.equal(body.llm, 'mock');
  assert.equal(body.oauth, false);
});

test('fetch adapter streams a mock plan over SSE', async () => {
  const handle = getHandle({});
  const response = await serveToFetch(handle, new Request('https://example.test/api/plan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      identity: 'hk-resident',
      matter: '人在香港，想给港澳居民来往内地通行证续签。',
      locale: 'zh-Hans',
    }),
  }));
  assert.equal(response.headers.get('content-type').includes('text/event-stream'), true);
  const parsed = events(await response.text());
  const roadmap = parsed.find((item) => item.event === 'roadmap').data;
  assert.equal(roadmap.mode, 'mock');
  assert.ok(roadmap.degradedMessage);
  assert.ok(roadmap.steps.length >= 1);
  const done = parsed.find((item) => item.event === 'done').data;
  assert.equal(done.ok, true);
});

test('fetch adapter preserves multiple Set-Cookie headers', async () => {
  const response = await serveToFetch((_req, res) => {
    res.writeHead(302, {
      Location: '/',
      'Set-Cookie': ['a=1; Path=/; HttpOnly', 'b=2; Path=/; HttpOnly'],
    });
    res.end();
  }, new Request('https://example.test/oauth/zhihu/callback'));
  assert.equal(response.status, 302);
  const cookies = response.headers.getSetCookie();
  assert.equal(cookies.length, 2);
  assert.ok(cookies.some((c) => c.startsWith('a=1')));
  assert.ok(cookies.some((c) => c.startsWith('b=2')));
});
