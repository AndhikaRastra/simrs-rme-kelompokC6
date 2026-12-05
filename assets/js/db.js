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
    this.setKunjungan(this.getKunjungan().filter(k => k.id !== id));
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
    const existing = this.getPasien().length + 1;
    return `RM-${y}-${String(existing).padStart(4, '0')}`;
  },

  // ── Seed Data ────────────────────────────────────────────
  seed() {
    if (this.get('seeded')) return;
    this.set('seeded', true);

    const pasienSeed = [
      { nama:'Budi Santoso', nik:'3517010101900001', tanggalLahir:'1990-01-01', jenisKelamin:'Laki-laki', golonganDarah:'O', alamat:'Jl. Merdeka No.12, Surabaya', noTelp:'081234567890', agama:'Islam', pekerjaan:'Pegawai Swasta', statusPernikahan:'Menikah', alergi:'Penisilin', catatanKhusus:'Riwayat hipertensi' },
      { nama:'Siti Rahayu', nik:'3517010202950002', tanggalLahir:'1995-02-02', jenisKelamin:'Perempuan', golonganDarah:'A', alamat:'Jl. Pahlawan No.5, Sidoarjo', noTelp:'082345678901', agama:'Islam', pekerjaan:'Guru', statusPernikahan:'Menikah', alergi:'-', catatanKhusus:'' },
      { nama:'Ahmad Fauzi', nik:'3517010303850003', tanggalLahir:'1985-03-03', jenisKelamin:'Laki-laki', golonganDarah:'B', alamat:'Jl. Diponegoro No.8, Gresik', noTelp:'083456789012', agama:'Islam', pekerjaan:'Wiraswasta', statusPernikahan:'Menikah', alergi:'Aspirin', catatanKhusus:'Riwayat diabetes' },
      { nama:'Dewi Lestari', nik:'3517010404000004', tanggalLahir:'2000-04-04', jenisKelamin:'Perempuan', golonganDarah:'AB', alamat:'Jl. Sudirman No.20, Surabaya', noTelp:'084567890123', agama:'Kristen', pekerjaan:'Mahasiswa', statusPernikahan:'Belum Menikah', alergi:'-', catatanKhusus:'' },
      { nama:'Rudi Hermanto', nik:'3517010505750005', tanggalLahir:'1975-05-05', jenisKelamin:'Laki-laki', golonganDarah:'O', alamat:'Jl. Ahmad Yani No.33, Malang', noTelp:'085678901234', agama:'Islam', pekerjaan:'PNS', statusPernikahan:'Menikah', alergi:'Sulfa', catatanKhusus:'Riwayat asma' },
    ];

    const poli = ['Poli Umum','Poli Jantung','Poli Paru','Poli Anak','Poli Kandungan','Poli Bedah'];
    const dokter = ['dr. Andi Wijaya, Sp.PD','dr. Budi Hartono, Sp.JP','dr. Citra Dewi, Sp.A','dr. Dani Kusuma, Sp.B','dr. Eka Putri, Sp.OG'];

    pasienSeed.forEach((p, i) => {
      const added = this.addPasien(p);

      // Kunjungan
      const tgl = new Date(); tgl.setDate(tgl.getDate() - i * 3);
      const k = this.addKunjungan({
        pasienId: added.id,
        tanggal: tgl.toISOString().split('T')[0],
        poli: poli[i % poli.length],
        dokter: dokter[i % dokter.length],
        keluhan: 'Pasien mengeluh ' + ['sakit kepala dan demam','batuk berdahak','nyeri dada','demam tinggi','sesak napas'][i],
        status: i === 0 ? 'Selesai' : i === 1 ? 'Dalam Pemeriksaan' : 'Selesai',
        caraBayar: ['BPJS Kesehatan','Umum','BPJS Ketenagakerjaan'][i % 3],
      });

      // Pemeriksaan
      this.addPemeriksaan({
        pasienId: added.id,
        kunjunganId: k.id,
        tanggal: tgl.toISOString().split('T')[0],
        tekananDarah: ['120/80','130/90','140/95','110/70','150/100'][i],
        nadi: String(72 + i * 4),
        suhu: String(36.5 + i * 0.3).substring(0,4),
        respirasiRate: String(18 + i),
        beratBadan: String(55 + i * 5),
        tinggiBadan: String(160 + i * 2),
        saturasi: String(97 + i),
        keluhanUtama: k.keluhan,
        riwayatPenyakit: p.catatanKhusus || '-',
        pemeriksaanFisik: 'Pasien tampak ' + ['sakit ringan','lemas','sesak','baik','gelisah'][i],
      });

      // Diagnosis
      const icdList = [
        {kode:'J11.1', nama:'Influenza dengan manifestasi pernapasan lain'},
        {kode:'J18.9', nama:'Pneumonia, tidak dijelaskan'},
        {kode:'I10', nama:'Hipertensi esensial (primer)'},
        {kode:'E11', nama:'Diabetes mellitus tipe 2'},
        {kode:'J45.9', nama:'Asma, tidak dijelaskan'},
      ];
      this.addDiagnosis({
        pasienId: added.id,
        kunjunganId: k.id,
        tanggal: tgl.toISOString().split('T')[0],
        kodeICD: icdList[i].kode,
        namaDiagnosis: icdList[i].nama,
        tipeDiagnosis: 'Utama',
        catatan: 'Berdasarkan anamnesis dan pemeriksaan fisik.',
        dokter: k.dokter,
      });

      // Tindakan
      const tindakanList = [
        'Injeksi paracetamol IV','Nebulisasi bronkodilator','EKG 12 lead','Pemeriksaan GDA','Spirometri'];
      this.addTindakan({
        pasienId: added.id,
        kunjunganId: k.id,
        tanggal: tgl.toISOString().split('T')[0],
        namaTindakan: tindakanList[i],
        kategori: ['Farmakologi','Prosedur','Diagnostik'][i % 3],
        keterangan: 'Dilakukan sesuai prosedur standar.',
        dokter: k.dokter,
        status: 'Selesai',
      });

      // Resume
      if (i < 3) {
        this.addResume({
          pasienId: added.id,
          kunjunganId: k.id,
          tanggal: tgl.toISOString().split('T')[0],
          kondisiMasuk: 'Pasien datang dengan ' + k.keluhan,
          kondisiKeluar: 'Kondisi membaik setelah penanganan',
          hasilPemeriksaan: 'TD: ' + ['120/80','130/90','140/95'][i] + ', Nadi: ' + String(72+i*4) + 'x/mnt',
          resumeDiagnosis: icdList[i].nama,
          resumeTindakan: tindakanList[i],
          instruksiPulang: 'Istirahat, minum obat sesuai resep, kontrol 1 minggu lagi.',
          dokter: k.dokter,
          statusPulang: 'Pulang Sembuh',
        });
      }
    });
  },

  // ── Stats ────────────────────────────────────────────────
  stats() {
    const today = new Date().toISOString().split('T')[0];
    return {
      totalPasien: this.getPasien().length,
      kunjunganHariIni: this.getKunjungan().filter(k => k.tanggal === today).length,
      kunjunganBulanIni: this.getKunjungan().filter(k => k.tanggal.startsWith(today.substring(0,7))).length,
      resumeDibuat: this.getResume().length,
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
function formatDate(str) {
  if (!str) return '-';
  const d = new Date(str);
  return d.toLocaleDateString('id-ID', { day:'2-digit', month:'long', year:'numeric' });
}

function calcAge(dob) {
  if (!dob) return '-';
  const today = new Date(), b = new Date(dob);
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

// Initialize seed data on first load
DB.seed();
