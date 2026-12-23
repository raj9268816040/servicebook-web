// Download counter API. The total is produced by a GitHub Action (downloads.json in the repo),
// so no GitHub API rate limit / token is needed here. Everything else is static assets.
const REPO = 'raj9268816040/servicebook-web';
const SHOW_MIN = 100; // counter stays hidden until the total reaches this
const TTL = 900; // seconds

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/downloads') return env.ASSETS.fetch(request);
    const cache = caches.default;
    const key = new Request(url.origin + '/api/downloads?v=3');
    let res = await cache.match(key);
    if (res) return res;
    let body;
    let failed = false;
    try {
      const r = await fetch('https://raw.githubusercontent.com/' + REPO + '/main/downloads.json', {
        headers: { 'User-Agent': 'servicebook-counter' },
      });
      if (!r.ok) throw new Error('raw ' + r.status);
      const j = await r.json();
      const count = Number(j.count) || 0;
      body = { count, show: count >= SHOW_MIN };
    } catch (e) {
      body = { count: 0, show: false };
      failed = true;
    }
    res = new Response(JSON.stringify(body), {
      headers: {
        'content-type': 'application/json',
        'cache-control': 'public, max-age=' + (failed ? 60 : TTL),
      },
    });
    await cache.put(key, res.clone());
    return res;
  },
};