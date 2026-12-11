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

function safeEqual(left, right) {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) {
    difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return difference === 0;
}

export async function onRequest({ request, env }) {
  if (!env.DB) return json({ error: 'Database D1 belum dihubungkan.' }, 503);
  if (!env.SIMRS_SYNC_TOKEN || env.SIMRS_SYNC_TOKEN.length < 24) {
    return json({ error: 'Kode sinkronisasi server belum dikonfigurasi.' }, 503);
  }
  const authorization = request.headers.get('Authorization') || '';
  if (!safeEqual(authorization, `Bearer ${env.SIMRS_SYNC_TOKEN}`)) {
    return json({ error: 'Kode sinkronisasi tidak sesuai.' }, 401);
  }

  if (request.method === 'GET') {
    try {
      const row = await env.DB.prepare(
        'SELECT revision, state_json FROM simrs_shared_state WHERE id = 1',
      ).first();
      if (!row) return json({ error: 'Database belum diinisialisasi.' }, 503);
      return json({ revision: Number(row.revision), state: JSON.parse(row.state_json) });
    } catch {
      return json({ error: 'Data bersama belum tersedia. Periksa tabel database D1.' }, 500);
    }
  }

  if (request.method !== 'PUT') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, PUT' } });
  }

  try {
    const contentLength = Number(request.headers.get('Content-Length') || 0);
    if (contentLength > MAX_BODY_BYTES) return json({ error: 'Payload terlalu besar untuk database demo.' }, 413);
    const bytes = await request.arrayBuffer();
    if (bytes.byteLength > MAX_BODY_BYTES) return json({ error: 'Payload terlalu besar untuk database demo.' }, 413);
    const payload = JSON.parse(new TextDecoder().decode(bytes));
    if (!payload || !Number.isSafeInteger(Number(payload.revision)) || Number(payload.revision) < 0 ||
        !payload.state || typeof payload.state !== 'object' || Array.isArray(payload.state)) {
      return json({ error: 'Format data sinkronisasi tidak valid.' }, 400);
    }

    const nextRevision = Number(payload.revision) + 1;
    const result = await env.DB.prepare(
      'UPDATE simrs_shared_state SET revision = ?, state_json = ? WHERE id = 1 AND revision = ?',
    ).bind(nextRevision, JSON.stringify(payload.state), Number(payload.revision)).run();

    if (Number(result.meta?.changes) !== 1) {
      return json({ error: 'Data berubah dari perangkat lain. Muat ulang halaman sebelum menyimpan lagi.' }, 409);
    }
    return json({ revision: nextRevision });
  } catch (error) {
    if (error instanceof SyntaxError) return json({ error: 'Isi data bukan JSON yang valid.' }, 400);
    return json({ error: 'Data belum dapat disimpan ke database D1.' }, 500);
  }
}
