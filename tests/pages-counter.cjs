'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

async function loadFunctions() {
  const mw = await import(pathToFileURL(path.join(__dirname, '..', 'functions', '_middleware.js')).href);
  const stats = await import(pathToFileURL(path.join(__dirname, '..', 'functions', 'stats.js')).href);
  return { onRequest: mw.onRequest, onRequestGet: stats.onRequestGet };
}

function makeKV() {
  const map = new Map();
  return {
    async get(k) { return map.has(k) ? map.get(k) : null; },
    async put(k, v) { map.set(k, String(v)); },
    dump() { return Object.fromEntries(map.entries()); }
  };
}

function makeContext(url, { method = 'GET', status = 200, env = {} } = {}) {
  const pending = [];
  return {
    request: new Request(url, { method }),
    env,
    waitUntil(p) { pending.push(Promise.resolve(p)); },
    async next() { return new Response('ok', { status }); },
    async flush() { await Promise.all(pending); }
  };
}

test('passes through safely when INKOGNITO_STATS KV is not bound', async () => {
  const { onRequest, onRequestGet } = await loadFunctions();
  const ctx = makeContext('https://inkognito.a-eye.cloud/');
  const res = await onRequest(ctx);
  await ctx.flush();
  assert.equal(res.status, 200);

  const statsRes = await onRequestGet({ env: {} });
  assert.deepEqual(await statsRes.json(), { configured: false });
});

test('counts page views and direct file downloads without reading headers', async () => {
  const { onRequest, onRequestGet } = await loadFunctions();
  const kv = makeKV();
  const env = { INKOGNITO_STATS: kv };

  for (const url of [
    'https://inkognito.a-eye.cloud/',
    'https://inkognito.a-eye.cloud/index.html',
    'https://inkognito.a-eye.cloud/inkognito.html'
  ]) {
    const ctx = makeContext(url, { env });
    const res = await onRequest(ctx);
    assert.equal(res.status, 200);
    await ctx.flush();
  }

  // Non-GET, non-200, and other paths should not increment counters
  const headCtx = makeContext('https://inkognito.a-eye.cloud/', { method: 'HEAD', env });
  await onRequest(headCtx);
  await headCtx.flush();

  const notFoundCtx = makeContext('https://inkognito.a-eye.cloud/', { status: 404, env });
  await onRequest(notFoundCtx);
  await notFoundCtx.flush();

  const ogCtx = makeContext('https://inkognito.a-eye.cloud/og.png', { env });
  await onRequest(ogCtx);
  await ogCtx.flush();

  const statsRes = await onRequestGet({ env });
  const body = await statsRes.json();
  assert.deepEqual(body, {
    configured: true,
    views: 2,
    viewsToday: 2,
    downloads: 1,
    downloadsToday: 1
  });
});
