const encoder = new TextEncoder();

function asBytes(chunk) {
  if (chunk == null) return new Uint8Array();
  if (typeof chunk === 'string') return encoder.encode(chunk);
  if (chunk instanceof Uint8Array) return chunk;
  if (ArrayBuffer.isView(chunk)) return new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength);
  if (chunk instanceof ArrayBuffer) return new Uint8Array(chunk);
  return encoder.encode(String(chunk));
}

function headersToNode(headers) {
  const out = {};
  for (const [key, value] of headers.entries()) {
    const name = key.toLowerCase();
    out[name] = out[name] ? `${out[name]}, ${value}` : value;
  }
  return out;
}

export async function serveToFetch(handle, request) {
  const url = new URL(request.url);
  const pathAndQuery = `${url.pathname}${url.search}`;
  const bodyBytes = request.method === 'GET' || request.method === 'HEAD'
    ? new Uint8Array()
    : new Uint8Array(await request.arrayBuffer());

  return new Promise((resolve, reject) => {
    const { readable, writable } = new TransformStream();
    const writer = writable.getWriter();
    let status = 200;
    const headers = new Headers();
    let headersSent = false;
    let ended = false;
    let writeChain = Promise.resolve();

    function enqueue(task) {
      writeChain = writeChain.then(task, reject);
      return writeChain;
    }

    function sendHeaders() {
      if (headersSent) return;
      headersSent = true;
      res.headersSent = true;
      resolve(new Response(readable, { status, headers }));
    }

    const req = {
      method: request.method,
      url: pathAndQuery,
      headers: headersToNode(request.headers),
      on(event, callback) {
        if (event === 'data') {
          queueMicrotask(() => {
            if (bodyBytes.byteLength) callback(bodyBytes);
          });
        } else if (event === 'end') {
          queueMicrotask(() => callback());
        }
        return req;
      },
      destroy() {},
    };

    const res = {
      headersSent: false,
      writeHead(code, maybeMessage, maybeHeaders) {
        status = Number(code) || 200;
        const hdrs = typeof maybeMessage === 'object' && maybeMessage
          ? maybeMessage
          : (maybeHeaders || {});
        for (const [key, value] of Object.entries(hdrs)) {
          if (value == null) continue;
          if (Array.isArray(value)) {
            for (const item of value) headers.append(key, String(item));
          } else {
            headers.set(key, String(value));
          }
        }
        sendHeaders();
        return res;
      },
      setHeader(key, value) {
        headers.set(key, String(value));
      },
      write(chunk) {
        if (!headersSent) sendHeaders();
        const bytes = asBytes(chunk);
        enqueue(() => writer.write(bytes));
        return true;
      },
      end(chunk) {
        if (ended) return res;
        ended = true;
        if (chunk != null) {
          if (!headersSent) sendHeaders();
          const bytes = asBytes(chunk);
          enqueue(() => writer.write(bytes));
        }
        if (!headersSent) sendHeaders();
        enqueue(() => writer.close());
        return res;
      },
    };

    Promise.resolve()
      .then(() => handle(req, res))
      .catch((error) => {
        if (!headersSent) {
          status = error && error.kind === 'bad_json' ? 400 : 500;
          const payload = JSON.stringify({
            error: (error && error.kind) || 'internal',
            message: error && error.kind === 'bad_json' ? '请求不是 JSON。' : '内部错误。',
          });
          headers.set('Content-Type', 'application/json; charset=utf-8');
          sendHeaders();
          ended = true;
          enqueue(() => writer.write(encoder.encode(payload))).then(() => enqueue(() => writer.close()));
          return;
        }
        if (!ended) {
          ended = true;
          enqueue(() => writer.close());
        }
      });
  });
}
