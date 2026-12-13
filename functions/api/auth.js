import { authenticateDemo } from './access.js';

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
  });
}

export async function onRequest({ request, env }) {
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
  try {
    const body = await request.json();
    const result = await authenticateDemo(body, env);
    if (result.error) return json({ error: result.error }, result.status);
    return json({ token: result.token, user: result.user });
  } catch {
    return json({ error: 'Data login tidak valid.' }, 400);
  }
}
