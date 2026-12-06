# Hosted Edge Counter (`inkognito.a-eye.cloud`)

These Cloudflare Pages Functions count page loads (`/` and `/index.html`) and direct file downloads (`/inkognito.html`) on the server edge without adding any JavaScript, cookies, beacons, or third-party requests to `inkognito.html`.

- **Zero PII**: Only integer counters (`views:total`, `views:YYYY-MM-DD`, `downloads:total`, `downloads:YYYY-MM-DD`) are stored. Request headers (`CF-Connecting-IP`, `User-Agent`, `Referer`, cookies) are never read or logged.
- **Offline copies untouched**: Local `inkognito.html` files opened from disk never trigger these functions.

## One-time Cloudflare Dashboard setup

1. Open **Cloudflare Dashboard -> Storage & Databases -> Workers KV** and create a namespace (e.g. `inkognito-stats`).
2. Open **Workers & Pages -> inkognito -> Settings -> Bindings** (Production).
3. Add a **KV namespace** binding:
   - **Variable name**: `INKOGNITO_STATS`
   - **KV namespace**: `inkognito-stats`
4. Redeploy (or push to `main`). Until `INKOGNITO_STATS` is bound, the site serves normally with no errors and `/stats` returns `{"configured":false}`.

## Inspecting counts

```bash
curl -s https://inkognito.a-eye.cloud/stats
```
