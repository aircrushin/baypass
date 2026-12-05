import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadConfig } from './config.js';
import { readDotEnv } from './dotenv.js';
import { publicError } from './errors.js';
import { createHandler, sendJson, TYPES } from './handler.js';

const PUBLIC_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public');

export async function nodeReadPublic(rel) {
  const target = path.resolve(PUBLIC_DIR, rel);
  if (!target.startsWith(`${PUBLIC_DIR}${path.sep}`) && target !== PUBLIC_DIR) {
    const error = new Error('forbidden');
    error.code = 'FORBIDDEN';
    throw error;
  }
  const body = await readFile(target);
  return { body, type: TYPES[path.extname(target)] || 'application/octet-stream' };
}

export function createApp(overrides = {}) {
  const handle = createHandler({
    ...overrides,
    readPublic: overrides.readPublic || nodeReadPublic,
  });
  return http.createServer((req, res) => {
    handle(req, res).catch((error) => {
      if (res.headersSent) {
        res.end();
        return;
      }
      const status = error.kind === 'bad_json' ? 400 : 500;
      const message = error.kind === 'bad_json'
        ? '请求不是 JSON。'
        : publicError(error).message;
      sendJson(res, status, { error: error.kind || 'internal', message });
    });
  });
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMain) {
  const fileEnv = readDotEnv(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../.env'));
  const env = { ...fileEnv };
  if (process.env.PORT) env.PORT = process.env.PORT;
  const config = loadConfig(env);
  const server = createApp({ config });
  server.listen(config.port, '0.0.0.0', () => {
    console.log(`BayPass listening on http://127.0.0.1:${config.port}`);
    console.log(`zhihu=${config.zhihuLive ? 'live' : 'mock'} llm=${config.llmLive ? 'live' : 'mock'} oauth=${config.oauthEnabled ? 'on' : 'off'}`);
  });
}
