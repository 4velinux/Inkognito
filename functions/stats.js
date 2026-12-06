// Public read-only endpoint returning aggregate integer counts only.
// Contains zero personal data, zero IPs, and zero visitor identifiers.

export async function onRequestGet(context) {
  const kv = context.env && context.env.INKOGNITO_STATS;
  const headers = {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store'
  };

  if (!kv) {
    return new Response(JSON.stringify({ configured: false }), { status: 200, headers });
  }

  const day = new Date().toISOString().slice(0, 10);
  const [views, viewsToday, downloads, downloadsToday] = await Promise.all([
    kv.get('views:total'),
    kv.get('views:' + day),
    kv.get('downloads:total'),
    kv.get('downloads:' + day)
  ]);

  return new Response(JSON.stringify({
    configured: true,
    views: Number(views) || 0,
    viewsToday: Number(viewsToday) || 0,
    downloads: Number(downloads) || 0,
    downloadsToday: Number(downloadsToday) || 0
  }), { status: 200, headers });
}
