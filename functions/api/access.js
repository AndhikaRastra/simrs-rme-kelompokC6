const DOCTOR_POLI = {
  'dr. Andi Wijaya, Sp.PD': 'Poli Penyakit Dalam',
  'dr. Budi Hartono, Sp.JP': 'Poli Jantung',
  'dr. Citra Dewi, Sp.A': 'Poli Anak',
  'dr. Dani Kusuma, Sp.B': 'Poli Bedah',
  'dr. Eka Putri, Sp.OG': 'Poli Kandungan',
  'dr. Fajar Nugroho, Sp.S': 'Poli Saraf',
  'dr. Gita Lestari, Sp.THT': 'Poli THT',
  'dr. Hendra Putra, Sp.M': 'Poli Mata',
  'dr. Intan Permata, Sp.PD': 'Poli Penyakit Dalam',
  'dr. Joko Santoso, Sp.An': 'Poli Anestesi',
};

const KEYS = ['pasien', 'kunjungan', 'pemeriksaan', 'diagnosis', 'tindakan', 'resep', 'resume'];
const CLINICAL = ['pemeriksaan', 'diagnosis', 'tindakan', 'resep', 'resume'];
const STATUSES = new Set(['Menunggu', 'Dalam Pemeriksaan', 'Selesai']);

function textEncoder(value) {
  return new TextEncoder().encode(value);
}

function toBase64Url(bytes) {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(value) {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(normalized + '='.repeat((4 - normalized.length % 4) % 4));
  return Uint8Array.from(binary, character => character.charCodeAt(0));
}

function safeEqual(left, right) {
  if (typeof left !== 'string' || typeof right !== 'string' || left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  return difference === 0;
}

async function hmacKey(secret) {
  return crypto.subtle.importKey('raw', textEncoder(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

async function sign(payload, secret) {
  const encoded = toBase64Url(textEncoder(JSON.stringify(payload)));
  const signature = await crypto.subtle.sign('HMAC', await hmacKey(secret), textEncoder(encoded));
  return `${encoded}.${toBase64Url(new Uint8Array(signature))}`;
}

export async function verifySession(request, env) {
  const secret = env.SIMRS_AUTH_SECRET || '';
  if (secret.length < 32) return null;
  const bearer = request.headers.get('Authorization') || '';
  const match = bearer.match(/^Bearer ([^.]+)\.([A-Za-z0-9_-]+)$/);
  if (!match) return null;
  try {
    const valid = await crypto.subtle.verify('HMAC', await hmacKey(secret), fromBase64Url(match[2]), textEncoder(match[1]));
    if (!valid) return null;
    const user = JSON.parse(new TextDecoder().decode(fromBase64Url(match[1])));
    if (user.exp <= Date.now() || !['Admin', 'Dokter', 'Perawat'].includes(user.role)) return null;
    if (user.role === 'Dokter' && (!DOCTOR_POLI[user.name] || DOCTOR_POLI[user.name] !== user.poli)) return null;
    if (user.role === 'Perawat' && user.poli !== 'Poli Umum') return null;
    return user;
  } catch {
    return null;
  }
}

export async function authenticateDemo(body, env) {
  const signingSecret = env.SIMRS_AUTH_SECRET || '';
  const syncCode = env.SIMRS_SYNC_TOKEN || '';
  if (signingSecret.length < 32) return { status: 503, error: 'Autentikasi server belum dikonfigurasi.' };
  if (syncCode.length < 24) return { status: 503, error: 'Kode demo server belum dikonfigurasi.' };
  if (!safeEqual(body?.syncCode, syncCode)) return { status: 401, error: 'Kode demo tidak sesuai.' };

  let user;
  if (body.username === 'admin' && body.password === 'admin123') {
    user = { username: 'admin', name: 'Admin Sistem', role: 'Admin', poli: '' };
  } else if (body.username === 'perawat' && body.password === 'perawat123') {
    user = { username: 'perawat', name: 'Ns. Sari D.', role: 'Perawat', poli: 'Poli Umum' };
  } else if (body.username === 'dokter' && body.password === 'dokter123' && DOCTOR_POLI[body.doctorName]) {
    user = { username: 'dokter', name: body.doctorName, role: 'Dokter', poli: DOCTOR_POLI[body.doctorName] };
  } else {
    return { status: 401, error: 'Nama pengguna atau kata sandi tidak sesuai.' };
  }

  const session = { ...user, exp: Date.now() + 8 * 60 * 60 * 1000 };
  return { status: 200, token: await sign(session, signingSecret), user };
}

function arrays(state) {
  return Object.fromEntries(KEYS.map(key => [key, Array.isArray(state?.[key]) ? state[key] : []]));
}

function visitAllowed(visit, user) {
  if (!visit) return false;
  if (user.role === 'Admin') return true;
  if (user.role === 'Dokter') return visit.dokter === user.name && visit.poli === user.poli;
  return user.role === 'Perawat' && visit.poli === user.poli;
}

function recordAllowed(record, key, visits, user) {
  const visit = visits.find(item => item.id === record?.kunjunganId);
  if (user.role === 'Admin') return true;
  if (!visitAllowed(visit, user)) return false;
  if (user.role === 'Dokter') return (record.assignedDoctorAtEntry || record.dokter) === user.name;
  return user.role === 'Perawat' && key === 'pemeriksaan';
}

export function filterState(rawState, user) {
  const state = arrays(rawState);
  if (user.role === 'Admin') return state;
  const visits = state.kunjungan.filter(visit => visitAllowed(visit, user));
  const visitIds = new Set(visits.map(visit => visit.id));
  const patientIds = new Set(visits.map(visit => visit.pasienId));
  const visible = {
    pasien: state.pasien.filter(patient => patientIds.has(patient.id)),
    kunjungan: visits,
  };
  for (const key of CLINICAL) visible[key] = state[key].filter(record => recordAllowed(record, key, state.kunjungan, user));
  return visible;
}

function sameEntity(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

function mergeVisitStatus(current, submitted, user) {
  const visible = current.kunjungan.filter(visit => visitAllowed(visit, user));
  if (!Array.isArray(submitted) || submitted.length !== visible.length) throw new Error('Perubahan poli atau dokter hanya dapat dilakukan admin.');
  const byId = new Map(submitted.map(visit => [visit?.id, visit]));
  if (byId.size !== visible.length) throw new Error('Daftar kunjungan tidak valid.');
  const output = current.kunjungan.map(visit => {
    if (!visitAllowed(visit, user)) return visit;
    const proposed = byId.get(visit.id);
    if (!proposed) throw new Error('Kunjungan tidak dapat dihapus oleh role ini.');
    const originalIdentity = { ...visit }; const nextIdentity = { ...proposed };
    delete originalIdentity.status; delete nextIdentity.status;
    if (!sameEntity(originalIdentity, nextIdentity) || !STATUSES.has(proposed.status)) {
      throw new Error('Role ini hanya dapat mengubah status kunjungan yang ditugaskan kepadanya.');
    }
    return proposed;
  });
  return output;
}

function mergeClinical(current, submitted, key, user) {
  if (!Array.isArray(submitted)) throw new Error('Format catatan klinis tidak valid.');
  const visible = current[key].filter(record => recordAllowed(record, key, current.kunjungan, user));
  const visibleIds = new Set(visible.map(record => record.id));
  const proposedById = new Map();
  for (const record of submitted) {
    if (!record || typeof record !== 'object' || typeof record.id !== 'string' || proposedById.has(record.id)) {
      throw new Error('Catatan klinis tidak valid.');
    }
    proposedById.set(record.id, record);
  }

  const retained = current[key].filter(record => !visibleIds.has(record.id));
  const result = [...retained];
  for (const record of submitted) {
    const prior = visible.find(item => item.id === record.id);
    const visit = current.kunjungan.find(item => item.id === record.kunjunganId);
    if (prior) {
      const immutable = ['id', 'kunjunganId', 'pasienId', 'assignedDoctorAtEntry', 'recordedBy'];
      if (immutable.some(field => record[field] !== prior[field])) throw new Error('Identitas dan penugasan catatan tidak dapat diubah.');
      if (!visitAllowed(visit, user)) throw new Error('Catatan berada di luar penugasan Anda.');
      if (user.role === 'Dokter' && (record.dokter !== user.name || (prior.assignedDoctorAtEntry || prior.dokter) !== user.name)) {
        throw new Error('Dokter hanya dapat mengubah catatan miliknya.');
      }
      result.push(record);
      continue;
    }
    if (current[key].some(item => item.id === record.id)) throw new Error('Catatan berada di luar penugasan Anda.');
    if (!visitAllowed(visit, user) || (record.pasienId && record.pasienId !== visit.pasienId)) {
      throw new Error('Kunjungan tidak berada dalam poli atau penugasan Anda.');
    }
    if (user.role === 'Dokter' && (key === 'pemeriksaan' || key === 'diagnosis' || key === 'tindakan' || key === 'resep' || key === 'resume')) {
      record.dokter = user.name;
      record.assignedDoctorAtEntry = visit.dokter;
      record.recordedBy = user.name;
    } else if (user.role === 'Perawat' && key === 'pemeriksaan') {
      record.dokter = visit.dokter || '';
      record.assignedDoctorAtEntry = visit.dokter || '';
      record.recordedBy = user.name;
    } else {
      throw new Error('Role ini tidak memiliki izin untuk menambah catatan tersebut.');
    }
    result.push(record);
  }
  return result;
}

export function mergeState(rawState, submittedState, user) {
  if (!submittedState || typeof submittedState !== 'object' || Array.isArray(submittedState)) throw new Error('Format data sinkronisasi tidak valid.');
  if (Object.keys(submittedState).some(key => !KEYS.includes(key))) throw new Error('Data memuat kolom yang tidak dikenal.');
  const current = arrays(rawState);
  const submitted = arrays(submittedState);
  if (user.role === 'Admin') {
    for (const key of CLINICAL) {
      if (!sameEntity(submitted[key], current[key])) throw new Error('Administrator tidak dapat mengubah catatan klinis dokter atau perawat.');
    }
    return { ...current, pasien: submitted.pasien, kunjungan: submitted.kunjungan };
  }

  const visibleBefore = filterState(current, user);
  for (const key of KEYS) {
    if (key === 'kunjungan' || (CLINICAL.includes(key) && (user.role === 'Dokter' || (user.role === 'Perawat' && key === 'pemeriksaan')))) continue;
    if (!sameEntity(submitted[key], visibleBefore[key])) throw new Error(`Role ini tidak dapat mengubah ${key}.`);
  }

  const next = { ...current };
  next.kunjungan = mergeVisitStatus(current, submitted.kunjungan, user);
  for (const key of CLINICAL) {
    if (user.role === 'Dokter' || (user.role === 'Perawat' && key === 'pemeriksaan')) {
      next[key] = mergeClinical(current, submitted[key], key, user);
    }
  }
  return next;
}
