import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = 47921;
const child = spawn(process.execPath, ['src/server.js'], {
  cwd: root,
  env: { ...process.env, PORT: String(port), ZHIHU_ACCESS_SECRET: '', LLM_API_KEY: '', ZHIHU_APP_ID: '', ZHIHU_APP_KEY: '' },
  stdio: ['ignore', 'ignore', 'inherit'],
});

function waitFor(url) {
  return new Promise((resolve, reject) => {
    const started = Date.now();
    const tick = async () => {
      try {
        const response = await fetch(url);
        if (response.ok) {
          resolve(await response.json());
          return;
        }
      } catch {
        // server still booting
      }
      if (Date.now() - started > 8000) reject(new Error('server did not start'));
      else setTimeout(tick, 150);
    };
    tick();
  });
}

try {
  const health = await waitFor(`http://127.0.0.1:${port}/api/health`);
  if (health.zhihu !== 'mock' || health.llm !== 'mock') {
    throw new Error(`expected mock mode, got ${JSON.stringify(health)}`);
  }
  const response = await fetch(`http://127.0.0.1:${port}/api/plan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      identity: 'hk-resident',
      matter: '人在香港，想给港澳居民来往内地通行证续签。',
      locale: 'zh-Hans',
    }),
  });
  const text = await response.text();
  if (!text.includes('event: roadmap') || !text.includes('"mode":"mock"')) {
    throw new Error(`plan stream missing roadmap:\n${text.slice(0, 400)}`);
  }
  console.log('smoke ok', health.service, 'mock roadmap');
} finally {
  child.kill('SIGTERM');
}
