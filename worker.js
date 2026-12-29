export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      const headers = { 'Content-Type': 'application/json' };

      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers });
      }
      if (request.method !== 'POST') {
        return new Response(
          JSON.stringify({ ok: false, error: 'POST only' }),
          { status: 405, headers }
        );
      }
      if (!env.APPS_SCRIPT_URL) {
        return new Response(
          JSON.stringify({ ok: false, error: 'APPS_SCRIPT_URL not set' }),
          { status: 500, headers }
        );
      }

      try {
        const body = await request.text();
        const res = await fetch(env.APPS_SCRIPT_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body,
          redirect: 'follow'
        });
        const text = await res.text();
        return new Response(text, { status: 200, headers });
      } catch (err) {
        return new Response(
          JSON.stringify({ ok: false, error: err.message || String(err) }),
          { status: 500, headers }
        );
      }
    }

    // Non-/api requests: serve static assets (handled by Cloudflare)
    return env.ASSETS.fetch(request);
  }
};
