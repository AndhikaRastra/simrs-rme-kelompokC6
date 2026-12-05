# 🏥 SIMRS – Rekam Medis Elektronik (RME)

> **Sistem Informasi Manajemen Rumah Sakit – Modul Rekam Medis Elektronik**  
> Dibuat untuk memenuhi tugas EAS mata kuliah Sistem Informasi

---

## 👥 Kelompok C6

| Nama | NRP | Role |
|------|-----|------|
| Andhika Rastra Negara | 5049231115 | Frontend & Core Logic |
| MR Hasina Bibi Husen | 5049231058 | Frontend & Modul Kunjungan |
| Innez Agnelia Aysa Putri Indraswari | 5049231060 | UI/UX & Modul Pemeriksaan |
| Gilbertha Farah Ormanda | 5049231069 | Modul Diagnosis & Resep |
| Faiz Arrafi K | 5049231118 | Laporan, Testing & Dokumentasi |

---

## 📌 Deskripsi Aplikasi

Aplikasi **SIMRS Modul Rekam Medis Elektronik (RME)** adalah sistem berbasis web untuk mengelola data rekam medis pasien di rumah sakit secara digital. Aplikasi mencakup seluruh alur pelayanan pasien mulai dari pendaftaran hingga pembuatan resume medis.

---

## 🚀 Cara Menjalankan Aplikasi

Aplikasi ini **tidak memerlukan instalasi backend atau database server**.  
Cukup buka file `index.html` di browser.

```bash
# Cara 1: Buka langsung di browser
Klik dua kali file index.html

# Cara 2: Gunakan Live Server di VS Code
Install ekstensi "Live Server" → klik kanan index.html → Open with Live Server
```

### Demo Login
| Username | Password | Role |
|----------|----------|------|
| `admin` | `admin123` | Administrator |
| `dokter` | `dokter123` | Dokter |
| `perawat` | `perawat123` | Perawat |

---

## 🗂️ Struktur Proyek

```
simrs-rme/
│
├── index.html                  # Halaman login
│
├── pages/
│   ├── dashboard.html          # Dashboard utama
│   ├── pasien.html             # Manajemen data pasien
│   ├── kunjungan.html          # Registrasi kunjungan
│   ├── pemeriksaan.html        # Pemeriksaan & tanda vital
│   ├── diagnosis.html          # Diagnosis dokter (ICD-10)
│   ├── tindakan.html           # Tindakan medis
│   ├── resep.html              # Resep obat (E-Resep)
│   ├── riwayat.html            # Timeline riwayat medis pasien
│   ├── resume.html             # Resume medis (bisa dicetak)
│   ├── pencarian.html          # Pencarian rekam medis
│   └── laporan.html            # Laporan & statistik
│
└── assets/
    ├── css/
    │   └── style.css           # Global stylesheet
    └── js/
        ├── db.js               # Database (localStorage) & utilities
        └── layout.js           # Sidebar & auth guard
```

---

## 🎯 Fitur Aplikasi

### 1. 🔐 Autentikasi
- Login dengan username & password
- Role-based access (Admin, Dokter, Perawat)
- Auto-redirect jika belum login

### 2. 🏠 Dashboard
- Statistik real-time: total pasien, kunjungan hari ini, menunggu, dsb.
- Grafik kunjungan per poli
- Aktivitas terbaru
- Daftar kunjungan hari ini
- Quick-access menu ke semua modul

### 3. 👤 Data Pasien
- Tambah, edit, hapus data pasien
- Informasi lengkap: NIK, tanggal lahir, gender, golongan darah, alergi, dsb.
- Nomor Rekam Medis otomatis (format: RM-YYYY-XXXX)
- Filter berdasarkan gender dan golongan darah
- Lihat riwayat lengkap per pasien (kunjungan, diagnosis, tindakan)
- Pagination dan pencarian

### 4. 📋 Registrasi Kunjungan
- Daftarkan kunjungan baru
- Pilih pasien, poli, dokter, cara bayar
- Update status kunjungan (Menunggu → Dalam Pemeriksaan → Selesai)
- Filter berdasarkan status, poli, dan tanggal
- Statistik kunjungan

### 5. 🩺 Pemeriksaan
- Catat tanda vital: TD, nadi, suhu, SpO₂, respirasi, BB/TB
- Kalkulasi IMT otomatis
- Catatan keluhan, riwayat penyakit, pemeriksaan fisik
- Lihat detail pemeriksaan lengkap dengan visual cards

### 6. 🔬 Diagnosis
- Input diagnosis berdasarkan kode ICD-10
- Autocomplete/suggestion kode ICD-10 (20+ kode tersedia)
- Tipe diagnosis: Utama, Penyerta, Komplikasi
- Filter berdasarkan tipe dan tanggal

### 7. 💊 Tindakan Medis
- Catat tindakan medis dengan kategori (Farmakologi, Prosedur, Diagnostik, Operasi, Rehabilitasi)
- Autocomplete nama tindakan
- Update status tindakan
- Filter berdasarkan kategori dan status

### 8. 📝 Resep Obat (E-Resep)
- Pencatatan resep obat (nama obat, jumlah, aturan pakai, status farmasi)
- Autocomplete nama obat & aturan pakai umum
- Peringatan otomatis jika obat berpotensi memicu alergi pasien
- Terhubung langsung ke Resume Medis

### 9. 📜 Riwayat Medis Pasien (Timeline)
- Tampilan kronologis lengkap per pasien dan per kunjungan
- Menampilkan identitas, peringatan alergi, vital signs, diagnosis, tindakan, resep, dan resume dalam satu halaman
- Tombol aksi cepat antar modul tanpa pilih pasien ulang

### 10. 📄 Resume Medis
- Buat resume lengkap dengan auto-fill dari pemeriksaan, diagnosis, tindakan, dan resep obat
- Kondisi masuk, hasil pemeriksaan, diagnosis, tindakan, terapi obat, kondisi keluar
- Instruksi/anjuran pulang
- Fitur **cetak resume** (print-ready)
- Status pulang: Pulang Sembuh, Dirujuk, Pulang Paksa, dsb.

### 11. 🔍 Pencarian
- Pencarian global di seluruh data (pasien, kunjungan, diagnosis, tindakan)
- Highlighting kata kunci yang dicari
- Filter berdasarkan kategori data
- Tampilan detail lengkap saat diklik

### 12. 📊 Laporan
- Statistik komprehensif dengan grafik batang
- Distribusi kunjungan per poli, status, cara bayar
- 10 diagnosis terbanyak
- Filter periode (hari ini, 7 hari, bulan ini, tahun ini, semua)
- Rekap tabel pasien dan kunjungan
- Export CSV (pasien & kunjungan), Backup/Restore JSON, Reset data, dan cetak laporan

---

## 🛠️ Teknologi yang Digunakan

| Layer | Teknologi |
|-------|-----------|
| Frontend | HTML5, CSS3, JavaScript (Vanilla) |
| Data Storage | Browser localStorage (tanpa backend) |
| Font | Google Fonts (Inter) |
| Version Control | Git & GitHub |

---

## 💾 Penyimpanan Data

Aplikasi menggunakan **localStorage** browser sehingga:
- ✅ Data tersimpan meskipun halaman di-refresh
- ✅ Tidak perlu server backend
- ✅ Berjalan 100% di browser
- ⚠️ Data berbeda antar browser/device (by design)

**Data awal:** Aplikasi dimulai dalam keadaan bersih (tanpa data dummy) sehingga data dapat diinput langsung sesuai kebutuhan.

---

## 📋 Kriteria Penilaian EAS

| Kriteria | Implementasi |
|----------|-------------|
| **Front-End** | UI modern responsif, sidebar navigasi, topbar, modal, toast notification |
| **Menu Pencarian** | Halaman Pencarian global + search di setiap halaman (pasien, kunjungan, dsb.) |
| **Fungsionalitas** | CRUD lengkap di semua modul, perubahan status, auto-fill, navigasi antar halaman |
| **Kompleksitas & Kelengkapan** | 10 halaman, 7 modul rekam medis, laporan statistik, cetak resume, pagination |

---

## 🗓️ Log Pengerjaan (GitHub Commit History)

Contoh commit yang dianjurkan:
```
feat: inisialisasi proyek & struktur folder
feat: tambah halaman login dengan autentikasi
feat: implementasi sidebar dan layout global
feat: halaman dashboard dengan statistik
feat: modul data pasien (CRUD + detail)
feat: modul registrasi kunjungan
feat: modul pemeriksaan & tanda vital
feat: modul diagnosis dengan ICD-10
feat: modul tindakan medis
feat: modul resume medis dengan fitur cetak
feat: halaman pencarian global
feat: halaman laporan & statistik
fix: perbaikan filter dan pagination
style: improve UI dan responsivitas
```

---

## 📸 Screenshots

> *Tambahkan screenshots aplikasi di sini setelah selesai*

---

## 📝 Catatan

- Aplikasi ini dibuat khusus untuk modul **Rekam Medis Elektronik**
- Tidak ada integrasi backend (sesuai arahan dosen tahun ini)
- Seluruh data disimpan di localStorage browser
