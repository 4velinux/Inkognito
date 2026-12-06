// Zero-PII page view and download counter for inkognito.a-eye.cloud.
// Runs at the Cloudflare Pages edge only. Never reads or stores IPs,
// cookies, User-Agent, Referer, or any request headers.
//
// Bind a Cloudflare Workers KV namespace named INKOGNITO_STATS in:
// Cloudflare Dashboard -> Workers & Pages -> inkognito -> Settings -> Bindings.
// If INKOGNITO_STATS is not bound yet, requests pass through untouched.

async function bump(kv, key) {
  const cur = Number(await kv.get(key)) || 0;
  await kv.put(key, String(cur + 1));
}

export async function onRequest(context) {
  const response = await context.next();
  const { request, env, waitUntil } = context;

  if (request.method !== 'GET' || response.status !== 200) return response;

  const kv = env && env.INKOGNITO_STATS;
  if (!kv) return response;

  const path = new URL(request.url).pathname;
  const day = new Date().toISOString().slice(0, 10);

  if (path === '/' || path === '/index.html') {
    waitUntil(Promise.all([
      bump(kv, 'views:total'),
      bump(kv, 'views:' + day)
    ]));
  } else if (path === '/inkognito.html') {
    waitUntil(Promise.all([
      bump(kv, 'downloads:total'),
      bump(kv, 'downloads:' + day)
    ]));
  }

  return response;
}
