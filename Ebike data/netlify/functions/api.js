// Netlify Function: server-side proxy to Apps Script.
// Browser → Netlify (same-origin, no CORS).
// Netlify → Apps Script (server-side, CORS irrelevant).

const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL;

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers,
      body: JSON.stringify({ ok: false, error: 'POST only' }) };
  }
  if (!APPS_SCRIPT_URL) {
    return { statusCode: 500, headers,
      body: JSON.stringify({ ok: false, error: 'APPS_SCRIPT_URL env var not set' }) };
  }

  try {
    const res = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: event.body,
      redirect: 'follow'
    });
    const text = await res.text();
    return { statusCode: 200, headers, body: text };
  } catch (err) {
    return { statusCode: 500, headers,
      body: JSON.stringify({ ok: false, error: err.message || String(err) }) };
  }
};