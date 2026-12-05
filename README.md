# 🏥 SIMRS – Rekam Medis Elektronik (RME)

> **Sistem Informasi Manajemen Rumah Sakit – Modul Rekam Medis Elektronik**  
> Proyek EAS Mata Kuliah Sistem Informasi — **Kelompok C6**

---

## 👥 Anggota Kelompok C6

| Nama | NRP | Peran |
|------|-----|------|
| Andhika Rastra Negara | 5049231115 | Frontend & Core Logic |
| MR Hasina Bibi Husen | 5049231058 | Frontend & Modul Kunjungan |
| Innez Agnelia Aysa Putri Indraswari | 5049231060 | UI/UX & Modul Pemeriksaan |
| Gilbertha Farah Ormanda | 5049231069 | Modul Diagnosis & Resep |
| Faiz Arrafi K | 5049231118 | Laporan, Testing & Dokumentasi |

---

## 📌 Deskripsi Aplikasi

Aplikasi **SIMRS – Modul Rekam Medis Elektronik (RME)** adalah aplikasi web untuk mengelola proses pencatatan rekam medis pasien di rumah sakit secara digital. Sistem ini mencakup alur pelayanan pasien secara menyeluruh mulai dari pendaftaran pasien, registrasi kunjungan, pemeriksaan tanda vital, diagnosis dokter berbasis ICD-10, tindakan medis, peresepan obat (E-Resep), timeline riwayat medis, hingga pencetakan resume medis pasien.

---

## 🔄 Alur Pelayanan di Aplikasi

1. **Login Petugas** — Masuk sesuai peran (Admin, Dokter, atau Perawat).
2. **Data Pasien** — Input identitas pasien (otomatis mendapatkan Nomor Rekam Medis `RM-YYYY-XXXX`).
3. **Registrasi Kunjungan** — Daftarkan kunjungan pasien ke poli dan dokter tujuan serta pantau status antrean.
4. **Pemeriksaan Awal** — Catat keluhan, pemeriksaan fisik, dan tanda vital beserta kalkulasi IMT otomatis.
5. **Diagnosis & Tindakan** — Catat diagnosis menggunakan kode ICD-10 dan tindakan medis yang diberikan.
6. **Resep Obat (E-Resep)** — Input terapi obat dengan pengecekan otomatis terhadap riwayat alergi pasien.
7. **Resume Medis & Riwayat** — Buat ringkasan medis (terisi otomatis dari data sebelumnya) siap cetak, serta pantau kronologi lengkap pasien di halaman Riwayat Medis.

---

## 🚀 Cara Menjalankan Aplikasi

Aplikasi berjalan langsung di sisi klien (*client-side*) tanpa memerlukan server backend atau instalasi database tambahan.

1. Buka folder proyek `simrs-rme` di **Visual Studio Code** (atau langsung klik dua kali `index.html`).
2. Jika menggunakan VS Code, jalankan dengan ekstensi **Live Server** (`klik kanan index.html → Open with Live Server`).
3. Masuk menggunakan salah satu akun berikut:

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
│   ├── dashboard.html          # Dashboard statistik & ringkasan harian
│   ├── pasien.html             # Manajemen data identitas pasien
│   ├── kunjungan.html          # Registrasi & status kunjungan
│   ├── pemeriksaan.html        # Pemeriksaan fisik, tanda vital & IMT
│   ├── diagnosis.html          # Diagnosis dokter (ICD-10)
│   ├── tindakan.html           # Pencatatan tindakan medis
│   ├── resep.html              # Resep obat (E-Resep) & cek alergi
│   ├── riwayat.html            # Timeline riwayat medis terpadu
│   ├── resume.html             # Resume medis (auto-fill & cetak)
│   ├── pencarian.html          # Pencarian rekam medis global
│   └── laporan.html            # Laporan statistik, export CSV & backup JSON
│
└── assets/
    ├── css/
    │   └── style.css           # Stylesheet utama & responsivitas
    └── js/
        ├── db.js               # Manajemen data localStorage & utilitas
        └── layout.js           # Sidebar navigasi, mobile toggle & auth guard
```

---

## 🎯 Modul & Fitur Utama

### 1. 🔐 Autentikasi
- Login menggunakan username, password, dan pilihan role (`Admin`, `Dokter`, `Perawat`).
- Proteksi halaman otomatis (*auth guard*) untuk mencegah akses sebelum login.

### 2. 🏠 Dashboard
- Ringkasan jumlah pasien, kunjungan hari ini, kunjungan bulan ini, antrean aktif, dan total resume.
- Grafik distribusi kunjungan per poli dan daftar aktivitas terbaru.
- Akses cepat (*quick actions*) ke seluruh modul pelayanan.

### 3. 👤 Data Pasien
- Tambah, edit, detail, dan hapus data pasien.
- Penomoran Rekam Medis otomatis (`RM-YYYY-XXXX`).
- Penyimpanan informasi lengkap termasuk NIK, golongan darah, catatan khusus, dan riwayat alergi.
- Filter berdasarkan gender dan golongan darah, pencarian cepat, serta pagination.

### 4. 📋 Registrasi Kunjungan
- Pendaftaran kunjungan pasien ke poli, dokter, dan cara bayar.
- Perubahan status antrean langsung di tabel (`Menunggu` → `Dalam Pemeriksaan` → `Selesai`).
- Filter berdasarkan status, poli, dan tanggal kunjungan.

### 5. 🩺 Pemeriksaan & Tanda Vital
- Pencatatan tekanan darah, nadi, suhu tubuh, laju napas, SpO₂, berat badan, dan tinggi badan.
- Perhitungan Indeks Massa Tubuh (IMT) otomatis beserta kategorinya.
- Tampilan detail pemeriksaan berbasis kartu visual tanda vital.

### 6. 🔬 Diagnosis Dokter (ICD-10)
- Pencatatan diagnosis Utama, Penyerta, dan Komplikasi.
- Fitur *autocomplete* kode dan nama penyakit ICD-10.

### 7. 💊 Tindakan Medis
- Pencatatan prosedur/tindakan medis berdasarkan kategori (*Farmakologi, Prosedur, Diagnostik, Operasi, Rehabilitasi*) dan status pelaksanaan.

### 8. 📝 Resep Obat (E-Resep)
- Pencatatan resep obat beserta jumlah, aturan pakai, dokter penulis resep, dan status farmasi.
- Peringatan otomatis apabila obat yang diinput berpotensi memicu alergi yang tercatat pada data pasien.

### 9. 📜 Riwayat Medis Pasien (Timeline)
- Tampilan kronologis terpadu untuk satu pasien mulai dari identitas, peringatan alergi, kunjungan, tanda vital, diagnosis, tindakan, resep obat, hingga resume medis.
- Dilengkapi tombol aksi cepat antar modul tanpa harus memilih ulang pasien.

### 10. 📄 Resume Medis
- Pembuatan ringkasan pelayanan pasien dengan pengisian otomatis (*auto-fill*) dari data pemeriksaan, diagnosis, tindakan, dan resep obat terakhir.
- Halaman pratinjau resume medis yang siap dicetak (*print-ready*).

### 11. 🔍 Pencarian Global
- Pencarian menyeluruh lintas data pasien, kunjungan, diagnosis, dan tindakan dengan penandaan (*highlight*) kata kunci dan filter kategori.

### 12. 📊 Laporan & Manajemen Data
- Grafik statistik kunjungan per poli, status kunjungan, cara bayar, dan 10 diagnosis terbanyak.
- Filter periode laporan (hari ini, 7 hari terakhir, bulan ini, tahun ini, atau seluruh data).
- Fitur **Export CSV** (pasien & kunjungan), **Backup/Restore JSON**, **Reset Data**, serta **Cetak Laporan**.

---

## ✨ Keunggulan Sistem

| Aspek | Implementasi |
|-------|--------------|
| **Antarmuka & Responsivitas** | Desain modern dengan sidebar navigasi, modal interaktif, toast notification, serta dukungan layar kecil (*mobile drawer*). |
| **Keterhubungan Alur Klinis** | Shortcut langsung antar tahap pelayanan (`Kunjungan → Pemeriksaan → Diagnosis → Tindakan → Resep → Resume`) tanpa input ulang. |
| **Pencarian & Filtering** | Pencarian global dengan *keyword highlight* ditambah pencarian dan filter spesifik di tiap halaman modul. |
| **Keamanan & Portabilitas Data** | Tersimpan persisten di browser (`localStorage`), dilengkapi peringatan alergi obat, ekspor CSV, serta backup & restore JSON. |

---

## 🛠️ Teknologi yang Digunakan

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Penyimpanan Data:** Browser `localStorage`
- **Tipografi:** Google Fonts (`Inter`)
- **Version Control:** Git & GitHub

---

## 📝 Catatan

- Sistem ini dikembangkan secara *standalone* untuk modul **Rekam Medis Elektronik (RME)**.
- Data disimpan secara lokal di browser pengguna melalui `localStorage` sehingga tetap tersimpan saat halaman dimuat ulang, dan dapat dipindahkan antar perangkat menggunakan fitur **Backup & Restore JSON** pada menu **Laporan**.
