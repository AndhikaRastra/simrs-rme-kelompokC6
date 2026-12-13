import { filterState, mergeState, verifySession } from './access.js';

const MAX_BODY_BYTES = 1_800_000;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export async function onRequest({ request, env }) {
  if (!env.DB) return json({ error: 'Database D1 belum dihubungkan.' }, 503);
  const user = await verifySession(request, env);
  if (!user) return json({ error: 'Sesi tidak valid atau sudah kedaluwarsa. Silakan masuk kembali.' }, 401);

  if (request.method === 'GET') {
    try {
      const row = await env.DB.prepare('SELECT revision, state_json FROM simrs_shared_state WHERE id = 1').first();
      if (!row) return json({ error: 'Database belum diinisialisasi.' }, 503);
      const fullState = JSON.parse(row.state_json);
      return json({ revision: Number(row.revision), state: filterState(fullState, user) });
    } catch {
      return json({ error: 'Data bersama belum tersedia. Periksa tabel database D1.' }, 500);
    }
  }

  if (request.method !== 'PUT') return new Response(null, { status: 405, headers: { Allow: 'GET, PUT' } });

  try {
    const contentLength = Number(request.headers.get('Content-Length') || 0);
    if (contentLength > MAX_BODY_BYTES) return json({ error: 'Payload terlalu besar untuk database demo.' }, 413);
    const bytes = await request.arrayBuffer();
    if (bytes.byteLength > MAX_BODY_BYTES) return json({ error: 'Payload terlalu besar untuk database demo.' }, 413);
    const payload = JSON.parse(new TextDecoder().decode(bytes));
    if (!payload || !Number.isSafeInteger(Number(payload.revision)) || Number(payload.revision) < 0) {
      return json({ error: 'Format data sinkronisasi tidak valid.' }, 400);
    }

    const row = await env.DB.prepare('SELECT revision, state_json FROM simrs_shared_state WHERE id = 1').first();
    if (!row) return json({ error: 'Database belum diinisialisasi.' }, 503);
    if (Number(row.revision) !== Number(payload.revision)) {
      return json({ error: 'Data berubah dari perangkat lain. Muat ulang halaman sebelum menyimpan lagi.' }, 409);
    }

    let nextState;
    try {
      nextState = mergeState(JSON.parse(row.state_json), payload.state, user);
    } catch (error) {
      return json({ error: error.message || 'Role ini tidak memiliki izin untuk perubahan tersebut.' }, 403);
    }

    const nextRevision = Number(row.revision) + 1;
    const result = await env.DB.prepare(
      'UPDATE simrs_shared_state SET revision = ?, state_json = ? WHERE id = 1 AND revision = ?',
    ).bind(nextRevision, JSON.stringify(nextState), Number(payload.revision)).run();
    if (Number(result.meta?.changes) !== 1) {
      return json({ error: 'Data berubah dari perangkat lain. Muat ulang halaman sebelum menyimpan lagi.' }, 409);
    }
    return json({ revision: nextRevision });
  } catch (error) {
    if (error instanceof SyntaxError) return json({ error: 'Isi data bukan JSON yang valid.' }, 400);
    return json({ error: 'Data belum dapat disimpan ke database D1.' }, 500);
  }
}
