export async function apiCall(action, data = {}, idToken = null) {
  const res = await fetch('/.netlify/functions/api', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action, idToken, data })
  });
  const text = await res.text();
  let body;
  try { body = JSON.parse(text); }
  catch { throw new Error('Invalid server response'); }
  if (!body.ok) throw new Error(body.error || 'Request failed');
  return body.data;
}