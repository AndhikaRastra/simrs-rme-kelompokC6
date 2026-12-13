import http from 'node:http';
import { createReadStream, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { authenticateDemo, filterState, mergeState, verifySession } from './functions/api/access.js';

const ROOT = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const TOKEN = process.env.SIMRS_SYNC_TOKEN || '';
const DATA_FILE = resolve(process.env.DATA_FILE || join(ROOT, 'data', 'simrs-state.json'));
const MAX_BODY_BYTES = 5 * 1024 * 1024;
const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon',
};

if (TOKEN.length < 24 || (process.env.SIMRS_AUTH_SECRET || '').length < 32) {
  console.error('Set SIMRS_SYNC_TOKEN (at least 24 characters) and SIMRS_AUTH_SECRET (at least 32 characters).');
  process.exit(1);
}

mkdirSync(dirname(DATA_FILE), { recursive: true });
let database = { revision: 0, state: {} };
if (existsSync(DATA_FILE)) {
  try { database = JSON.parse(readFileSync(DATA_FILE, 'utf8')); }
  catch { console.error(`Could not read JSON data file: ${DATA_FILE}`); process.exit(1); }
}

function json(res, status, value) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(value));
}

function saveDatabase() {
  const tempFile = `${DATA_FILE}.tmp`;
  writeFileSync(tempFile, JSON.stringify(database), { mode: 0o600 });
  renameSync(tempFile, DATA_FILE);
}

async function readBody(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new Error('Payload terlalu besar (maksimum 5 MB).');
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

const server = http.createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname === '/api/auth') {
    if (req.method !== 'POST') return json(res, 405, { error: 'Metode tidak diizinkan.' });
    try {
      const result = await authenticateDemo(await readBody(req), process.env);
      return json(res, result.status, result.error ? { error: result.error } : { token: result.token, user: result.user });
    } catch (error) {
      return json(res, 400, { error: error.message || 'Data login tidak valid.' });
    }
  }

  if (pathname === '/api/state') {
    const user = await verifySession({ headers: new Headers({ Authorization: req.headers.authorization || '' }) }, process.env);
    if (!user) return json(res, 401, { error: 'Sesi tidak valid atau sudah kedaluwarsa. Silakan masuk kembali.' });
    if (req.method === 'GET') return json(res, 200, { revision: database.revision, state: filterState(database.state, user) });
    if (req.method === 'PUT') {
      try {
        const payload = await readBody(req);
        if (!payload || typeof payload.state !== 'object' || Array.isArray(payload.state)) {
          return json(res, 400, { error: 'Format data sinkronisasi tidak valid.' });
        }
        if (Number(payload.revision) !== database.revision) {
          return json(res, 409, { error: 'Data berubah dari perangkat lain. Muat ulang halaman sebelum menyimpan lagi.' });
        }
        const state = mergeState(database.state, payload.state, user);
        database = { revision: database.revision + 1, state };
        saveDatabase();
        return json(res, 200, { revision: database.revision });
      } catch (error) {
        return json(res, 403, { error: error.message || 'Perubahan tidak diizinkan.' });
      }
    }
    res.setHeader('Allow', 'GET, PUT');
    return json(res, 405, { error: 'Metode tidak diizinkan.' });
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return json(res, 405, { error: 'Metode tidak diizinkan.' });
  }
  let relative = decodeURIComponent(pathname === '/' ? '/index.html' : pathname);
  relative = normalize(relative).replace(/^([/\\])+/, '');
  if (relative !== 'index.html' && !relative.startsWith(`assets${sep}`) && !relative.startsWith(`pages${sep}`)) {
    return json(res, 404, { error: 'Halaman tidak ditemukan.' });
  }
  const target = resolve(ROOT, relative);
  if (target !== ROOT && !target.startsWith(ROOT + sep)) return json(res, 403, { error: 'Akses ditolak.' });
  if (!existsSync(target)) return json(res, 404, { error: 'Halaman tidak ditemukan.' });
  res.writeHead(200, { 'Content-Type': CONTENT_TYPES[extname(target)] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff' });
  if (req.method === 'HEAD') return res.end();
  createReadStream(target).pipe(res);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`SIMRS RME listening on port ${PORT}`);
  console.log(`Persistent data file: ${DATA_FILE}`);
});
