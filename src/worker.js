// Download counter API: total APK downloads across ALL GitHub releases.
// Everything else is served from static assets.
const REPO = 'raj9268816040/servicebook-web';
const SHOW_MIN = 100; // counter is hidden until total reaches this
const TTL = 900; // seconds

async function total() {
  const r = await fetch('https://api.github.com/repos/' + REPO + '/releases?per_page=100', {
    headers: { 'User-Agent': 'servicebook-counter', 'Accept': 'application/vnd.github+json' },
  });
  if (!r.ok) throw new Error('github ' + r.status);
  const releases = await r.json();
  let sum = 0;
  for (const rel of releases) {
    for (const a of rel.assets || []) {
      if (/\.apk$/i.test(a.name)) sum += a.download_count || 0;
    }
  }
  return sum;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/downloads') return env.ASSETS.fetch(request);
    const cache = caches.default;
    const key = new Request(url.origin + '/api/downloads');
    let res = await cache.match(key);
    if (res) return res;
    let body;
    try {
      const count = await total();
      body = { count, show: count >= SHOW_MIN };
    } catch (e) {
      body = { count: 0, show: false };
    }
    res = new Response(JSON.stringify(body), {
      headers: {
        'content-type': 'application/json',
        'cache-control': 'public, max-age=' + TTL,
      },
    });
    await cache.put(key, res.clone());
    return res;
  },
};