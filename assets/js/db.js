// ============================================================
//  SIMRS RME – Data Storage & Utilities
//  File: assets/js/db.js
// ============================================================

const DB = {
  PREFIX: 'simrs_',

  get(key) {
    try {
      const val = localStorage.getItem(this.PREFIX + key);
      return val ? JSON.parse(val) : null;
    } catch { return null; }
  },

  set(key, value) {
    localStorage.setItem(this.PREFIX + key, JSON.stringify(value));
  },

  // ── Pasien ──────────────────────────────────────────────
  getPasien()     { return this.get('pasien') || []; },
  setPasien(arr)  { this.set('pasien', arr); },

  addPasien(p) {
    const arr = this.getPasien();
    p.id   = this.genId('P');
    p.noRM = this.genRM();
    p.createdAt = new Date().toISOString();
    arr.push(p);
    this.setPasien(arr);
    return p;
  },

  updatePasien(id, data) {
    const arr = this.getPasien().map(p => p.id === id ? { ...p, ...data } : p);
    this.setPasien(arr);
  },

  deletePasien(id) {
    this.setPasien(this.getPasien().filter(p => p.id !== id));
    // cascade
    this.setKunjungan(this.getKunjungan().filter(k => k.pasienId !== id));
    this.setPemeriksaan(this.getPemeriksaan().filter(x => x.pasienId !== id));
    this.setDiagnosis(this.getDiagnosis().filter(x => x.pasienId !== id));
    this.setTindakan(this.getTindakan().filter(x => x.pasienId !== id));
    this.setResep(this.getResep().filter(x => x.pasienId !== id));
    this.setResume(this.getResume().filter(x => x.pasienId !== id));
  },

  findPasien(id) { return this.getPasien().find(p => p.id === id); },

  // ── Kunjungan ────────────────────────────────────────────
  getKunjungan()     { return this.get('kunjungan') || []; },
  setKunjungan(arr)  { this.set('kunjungan', arr); },

  addKunjungan(k) {
    const arr = this.getKunjungan();
    k.id = this.genId('K');
    k.createdAt = new Date().toISOString();
    k.status = k.status || 'Menunggu';
    arr.push(k);
    this.setKunjungan(arr);
    return k;
  },

  updateKunjungan(id, data) {
    const arr = this.getKunjungan().map(k => k.id === id ? { ...k, ...data } : k);
    this.setKunjungan(arr);
  },

  deleteKunjungan(id) {
    const hasLinkedClinicalRecord = [
      ...this.getPemeriksaan(), ...this.getDiagnosis(), ...this.getTindakan(), ...this.getResep(), ...this.getResume()
    ].some(record => record.kunjunganId === id);
    if (hasLinkedClinicalRecord) return false;
    this.setKunjungan(this.getKunjungan().filter(k => k.id !== id));
    return true;
  },

  findKunjungan(id) { return this.getKunjungan().find(k => k.id === id); },

  // ── Pemeriksaan ──────────────────────────────────────────
  getPemeriksaan()     { return this.get('pemeriksaan') || []; },
  setPemeriksaan(arr)  { this.set('pemeriksaan', arr); },

  addPemeriksaan(x) {
    const arr = this.getPemeriksaan();
    x.id = this.genId('PE');
    x.createdAt = new Date().toISOString();
    arr.push(x);
    this.setPemeriksaan(arr);
    return x;
  },

  updatePemeriksaan(id, data) {
    const arr = this.getPemeriksaan().map(x => x.id === id ? { ...x, ...data } : x);
    this.setPemeriksaan(arr);
  },

  deletePemeriksaan(id) {
    this.setPemeriksaan(this.getPemeriksaan().filter(x => x.id !== id));
  },

  // ── Diagnosis ────────────────────────────────────────────
  getDiagnosis()     { return this.get('diagnosis') || []; },
  setDiagnosis(arr)  { this.set('diagnosis', arr); },

  addDiagnosis(d) {
    const arr = this.getDiagnosis();
    d.id = this.genId('D');
    d.createdAt = new Date().toISOString();
    arr.push(d);
    this.setDiagnosis(arr);
    return d;
  },

  updateDiagnosis(id, data) {
    const arr = this.getDiagnosis().map(d => d.id === id ? { ...d, ...data } : d);
    this.setDiagnosis(arr);
  },

  deleteDiagnosis(id) {
    this.setDiagnosis(this.getDiagnosis().filter(d => d.id !== id));
  },

  // ── Tindakan ─────────────────────────────────────────────
  getTindakan()     { return this.get('tindakan') || []; },
  setTindakan(arr)  { this.set('tindakan', arr); },

  addTindakan(t) {
    const arr = this.getTindakan();
    t.id = this.genId('T');
    t.createdAt = new Date().toISOString();
    arr.push(t);
    this.setTindakan(arr);
    return t;
  },

  updateTindakan(id, data) {
    const arr = this.getTindakan().map(t => t.id === id ? { ...t, ...data } : t);
    this.setTindakan(arr);
  },

  deleteTindakan(id) {
    this.setTindakan(this.getTindakan().filter(t => t.id !== id));
  },

  // ── Resep Obat ───────────────────────────────────────────
  getResep()     { return this.get('resep') || []; },
  setResep(arr)  { this.set('resep', arr); },

  addResep(r) {
    const arr = this.getResep();
    r.id = this.genId('RX');
    r.createdAt = new Date().toISOString();
    arr.push(r);
    this.setResep(arr);
    return r;
  },

  updateResep(id, data) {
    const arr = this.getResep().map(r => r.id === id ? { ...r, ...data } : r);
    this.setResep(arr);
  },

  deleteResep(id) {
    this.setResep(this.getResep().filter(r => r.id !== id));
  },

  // ── Resume Medis ─────────────────────────────────────────
  getResume()     { return this.get('resume') || []; },
  setResume(arr)  { this.set('resume', arr); },

  addResume(r) {
    const arr = this.getResume();
    r.id = this.genId('R');
    r.createdAt = new Date().toISOString();
    arr.push(r);
    this.setResume(arr);
    return r;
  },

  updateResume(id, data) {
    const arr = this.getResume().map(r => r.id === id ? { ...r, ...data } : r);
    this.setResume(arr);
  },

  deleteResume(id) {
    this.setResume(this.getResume().filter(r => r.id !== id));
  },

  // ── Helpers ──────────────────────────────────────────────
  genId(prefix) {
    return prefix + Date.now() + Math.random().toString(36).slice(2, 6).toUpperCase();
  },

  genRM() {
    const y = new Date().getFullYear();
    const prefix = `RM-${y}-`;
    const maxNum = this.getPasien().reduce((max, p) => {
      if (p.noRM && p.noRM.startsWith(prefix)) {
        const n = parseInt(p.noRM.slice(prefix.length), 10);
        return isNaN(n) ? max : Math.max(max, n);
      }
      return max;
    }, 0);
    return `${prefix}${String(maxNum + 1).padStart(4, '0')}`;
  },

  clearAllData() {
    ['pasien', 'kunjungan', 'pemeriksaan', 'diagnosis', 'tindakan', 'resep', 'resume', 'seeded'].forEach(k => {
      localStorage.removeItem(this.PREFIX + k);
    });
  },

  exportAll() {
    return {
      exportedAt: new Date().toISOString(),
      pasien: this.getPasien(),
      kunjungan: this.getKunjungan(),
      pemeriksaan: this.getPemeriksaan(),
      diagnosis: this.getDiagnosis(),
      tindakan: this.getTindakan(),
      resep: this.getResep(),
      resume: this.getResume(),
    };
  },

  importAll(data) {
    if (!data || typeof data !== 'object') throw new Error('Format JSON tidak valid');
    if (Array.isArray(data.pasien)) this.setPasien(data.pasien);
    if (Array.isArray(data.kunjungan)) this.setKunjungan(data.kunjungan);
    if (Array.isArray(data.pemeriksaan)) this.setPemeriksaan(data.pemeriksaan);
    if (Array.isArray(data.diagnosis)) this.setDiagnosis(data.diagnosis);
    if (Array.isArray(data.tindakan)) this.setTindakan(data.tindakan);
    if (Array.isArray(data.resep)) this.setResep(data.resep);
    if (Array.isArray(data.resume)) this.setResume(data.resume);
  },

  clearLegacySeed() {
    // Hapus sisa data dummy versi sebelumnya sekali saja di browser
    if (this.get('seeded')) {
      this.clearAllData();
    }
  },

  // ── Stats ────────────────────────────────────────────────
  stats() {
    const today = localDateISO();
    return {
      totalPasien: this.getPasien().length,
      kunjunganHariIni: this.getKunjungan().filter(k => k.tanggal === today).length,
      kunjunganBulanIni: this.getKunjungan().filter(k => k.tanggal.startsWith(today.substring(0,7))).length,
      resumeDibuat: this.getResume().length,
      totalResep: this.getResep().length,
      menunggu: this.getKunjungan().filter(k => k.status === 'Menunggu').length,
      dalamPemeriksaan: this.getKunjungan().filter(k => k.status === 'Dalam Pemeriksaan').length,
    };
  },
};

// ── Toast Notification ───────────────────────────────────────
function showToast(msg, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success:'✓', danger:'✕', warning:'⚠' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || '✓'}</span> ${msg}`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(20px)'; toast.style.transition = '0.3s'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// ── Format Utilities ─────────────────────────────────────────
function localDateISO(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseLocalDate(value) {
  const match = String(value || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return match ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])) : new Date(value);
}

function formatDate(str) {
  if (!str) return '-';
  const d = parseLocalDate(str);
  if (Number.isNaN(d.getTime())) return '-';
  return d.toLocaleDateString('id-ID', { day:'2-digit', month:'long', year:'numeric' });
}

function calcAge(dob) {
  if (!dob) return '-';
  const today = new Date(), b = parseLocalDate(dob);
  let age = today.getFullYear() - b.getFullYear();
  if (today < new Date(today.getFullYear(), b.getMonth(), b.getDate())) age--;
  return age + ' tahun';
}

function avatarColor(name) {
  const colors = ['#0ea5e9','#6366f1','#10b981','#f59e0b','#ef4444','#8b5cf6','#ec4899','#14b8a6'];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

function getInitials(name) {
  if (!name) return '?';
  return name.split(' ').map(w => w[0]).slice(0,2).join('').toUpperCase();
}

// ── Page Routing ─────────────────────────────────────────────
function navigate(page, params = {}) {
  window.location.href = page + (Object.keys(params).length ? '?' + new URLSearchParams(params) : '');
}

function getParams() {
  return Object.fromEntries(new URLSearchParams(window.location.search));
}

// ── Confirm Dialog ───────────────────────────────────────────
function confirmDelete(msg, onConfirm) {
  if (confirm('⚠️ ' + (msg || 'Yakin ingin menghapus data ini?'))) onConfirm();
}

// Bersihkan sisa data dummy lama (jika ada) agar mulai dari database kosong
DB.clearLegacySeed();
