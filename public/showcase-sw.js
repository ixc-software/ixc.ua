/* Caches finished showcase media and answers Range requests from that copy.
   Partial responses are never stored. Playback falls through to the network
   until a complete file has been cached. */
const CACHE = 'ixc-showcase-v1';
const PREFIX = '/media/showcase/';
const memory = new Map();

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => key.startsWith('ixc-showcase-') && key !== CACHE).map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(PREFIX)) return;
  if (event.request.method !== 'GET') return;
  event.respondWith(handle(event, url).catch(() => fetch(event.request)));
});

async function handle(event, url) {
  const cache = await caches.open(CACHE);
  const fullKey = url.origin + url.pathname;
  const range = event.request.headers.get('range');
  const cached = await cache.match(fullKey);

  if (cached) {
    const buf = await fullBuffer(fullKey, cached);
    const type = cached.headers.get('content-type') || typeFor(url.pathname);
    if (!range) return fullResponse(buf.slice(0), type);
    const part = parseRange(range, buf.byteLength);
    if (!part) {
      return new Response(null, {
        status: 416,
        headers: { 'Content-Range': `bytes */${buf.byteLength}` },
      });
    }
    return new Response(buf.slice(part.start, part.end + 1), {
      status: 206,
      headers: {
        'Content-Type': type,
        'Content-Length': String(part.end - part.start + 1),
        'Content-Range': `bytes ${part.start}-${part.end}/${buf.byteLength}`,
        'Accept-Ranges': 'bytes',
      },
    });
  }

  const net = await fetch(event.request);
  const store = storeIfComplete(cache, fullKey, net, url.pathname);
  if (store) event.waitUntil(store);
  return net;
}

function storeIfComplete(cache, fullKey, response, pathname) {
  if (!response || !response.ok) return null;
  if (response.status === 200) {
    const copy = response.clone();
    return cache.put(fullKey, copy);
  }
  if (response.status !== 206) return null;
  const spec = parseContentRange(response.headers.get('content-range'));
  if (!spec || spec.start !== 0 || spec.end !== spec.total - 1) return null;
  const copy = response.clone();
  const type = response.headers.get('content-type') || typeFor(pathname);
  return copy.arrayBuffer().then((buf) => {
    if (buf.byteLength !== spec.total) return;
    remember(fullKey, buf);
    return cache.put(
      fullKey,
      new Response(buf.slice(0), {
        status: 200,
        headers: {
          'Content-Type': type,
          'Content-Length': String(buf.byteLength),
          'Accept-Ranges': 'bytes',
        },
      }),
    );
  }).catch(() => {});
}

function remember(fullKey, buf) {
  memory.set(fullKey, buf);
  if (memory.size <= 3) return;
  const oldest = memory.keys().next().value;
  if (oldest) memory.delete(oldest);
}

async function fullBuffer(fullKey, cached) {
  const hit = memory.get(fullKey);
  if (hit) return hit;
  const buf = await cached.arrayBuffer();
  remember(fullKey, buf);
  return buf;
}

function fullResponse(buf, type) {
  return new Response(buf, {
    status: 200,
    headers: {
      'Content-Type': type,
      'Content-Length': String(buf.byteLength),
      'Accept-Ranges': 'bytes',
    },
  });
}

function typeFor(pathname) {
  if (pathname.endsWith('.webm')) return 'video/webm';
  if (pathname.endsWith('.webp')) return 'image/webp';
  return 'video/mp4';
}

function parseRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(header.trim());
  if (!match || size <= 0) return null;
  let start = match[1] === '' ? null : Number(match[1]);
  let end = match[2] === '' ? null : Number(match[2]);
  if (start === null && end !== null) {
    start = Math.max(0, size - end);
    end = size - 1;
  } else if (start !== null && end === null) {
    end = size - 1;
  }
  if (start === null || end === null || Number.isNaN(start) || Number.isNaN(end)) return null;
  if (start < 0 || start >= size || start > end) return null;
  return { start, end: Math.min(end, size - 1) };
}

function parseContentRange(header) {
  if (!header) return null;
  const match = /^bytes (\d+)-(\d+)\/(\d+)$/i.exec(header.trim());
  if (!match) return null;
  return { start: Number(match[1]), end: Number(match[2]), total: Number(match[3]) };
}
