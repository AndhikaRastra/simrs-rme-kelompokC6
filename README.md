# SIMRS RME — Rekam Medis Elektronik

Prototipe aplikasi web **Sistem Informasi Manajemen Rumah Sakit (SIMRS)** untuk simulasi alur **Rekam Medis Elektronik (RME)**. Proyek ini dibuat sebagai tugas akademik EAS Mata Kuliah Sistem Informasi oleh **Kelompok C6**.

> **Penting:** aplikasi ini hanya untuk demonstrasi akademik. Gunakan data fiktif. Aplikasi belum dirancang untuk pelayanan klinis, penggunaan produksi, atau penyimpanan data pasien sungguhan.

## Daftar isi

- [Fitur dan modul](#fitur-dan-modul)
- [Alur penggunaan](#alur-penggunaan)
- [Menjalankan aplikasi](#menjalankan-aplikasi)
- [Akun demo](#akun-demo)
- [Teknologi dan struktur proyek](#teknologi-dan-struktur-proyek)
- [Penyimpanan dan pengelolaan data](#penyimpanan-dan-pengelolaan-data)
- [Sinkronisasi antarperangkat](#sinkronisasi-antarperangkat)
- [Batasan dan keamanan](#batasan-dan-keamanan)
- [Tim pengembang](#tim-pengembang)

## Fitur dan modul

| Modul | Kegunaan |
|---|---|
| **Dashboard** | Menampilkan ringkasan data dan akses cepat menuju modul pelayanan. |
| **Data Pasien** | Menambah, mencari, memperbarui, melihat detail, dan menghapus data pasien demo; informasi alergi dapat dicatat. |
| **Registrasi Kunjungan** | Mencatat kunjungan pasien, poli, dokter, keluhan, serta status kunjungan. |
| **Pemeriksaan** | Mencatat hasil pemeriksaan dan tanda vital sebagai bagian dari simulasi pelayanan. |
| **Diagnosis** | Mencatat diagnosis pada pasien dan kunjungan, termasuk kode ICD-10 dari daftar saran lokal. |
| **Tindakan Medis** | Mencatat tindakan yang dilakukan dalam kunjungan. |
| **Resep Obat** | Mencatat obat dan status resep, menautkannya ke diagnosis pada kunjungan terkait, serta menampilkan konfirmasi bila pasien memiliki catatan alergi. |
| **Riwayat Medis** | Melihat catatan pelayanan pasien dari kunjungan yang tersimpan. |
| **Resume Medis** | Membuat ringkasan kondisi, pemeriksaan, diagnosis, tindakan, terapi/resep, dan status pulang; resume dapat dilihat dan dicetak. |
| **Pencarian** | Membantu menemukan data dalam aplikasi. |
| **Laporan** | Menyajikan ringkasan data, ekspor CSV, serta pencadangan dan pemulihan data JSON. |

Nama modul dan cakupan fitur mengikuti prototipe yang tersedia. Data dan proses di dalamnya tidak terhubung ke sistem rumah sakit atau layanan kesehatan eksternal.

## Alur penggunaan

Alur demonstrasi yang disarankan:

1. Masuk menggunakan salah satu akun demo.
2. Tambahkan pasien fiktif atau pilih pasien contoh.
3. Catat kunjungan dan keluhan pasien.
4. Isi hasil pemeriksaan.
5. Catat diagnosis pada kunjungan tersebut.
6. Tambahkan tindakan medis dan resep bila diperlukan.
7. Tinjau riwayat pasien dan buat resume medis.
8. Buka laporan untuk melihat ringkasan atau mencoba ekspor/cadangan data.

## Menjalankan aplikasi

### Persiapan

- Komputer dengan browser modern.
- Visual Studio Code.
- Ekstensi **Live Server** di Visual Studio Code.
- Node.js versi 20 atau lebih baru untuk menjalankan server dengan sinkronisasi.

### Langkah menjalankan

1. Unduh repositori sebagai ZIP dari GitHub, lalu ekstrak, atau klon repositori:

   ```bash
   git clone https://github.com/AndhikaRastra/simrs-rme-kelompokC6.git
   ```

2. Buka folder hasil ekstrak/klon sebagai folder proyek di Visual Studio Code. Pastikan yang dibuka adalah folder utama yang berisi `index.html`, `pages/`, dan `assets/`.
3. Di Explorer, klik kanan `index.html`, lalu pilih **Open with Live Server**.
4. Browser akan membuka halaman masuk aplikasi. Masuk dengan salah satu akun demo di bawah.

Untuk mode lokal satu perangkat, aplikasi tetap dapat dijalankan dengan Live Server. Untuk sinkronisasi, jalankan server Node:

```bash
SIMRS_SYNC_TOKEN="ganti-dengan-kode-acak-panjang" npm start
```

Di macOS/Linux, kode acak dapat dibuat dengan `openssl rand -hex 32`. Buka `http://localhost:3000` untuk masuk. Masukkan kode sinkronisasi yang sama pada setiap perangkat. Jangan commit kode tersebut ke GitHub.

## Sinkronisasi antarperangkat

Server Node menyediakan API untuk membaca dan menyimpan satu salinan data bersama. Agar perangkat dapat mengaksesnya melalui internet:

1. Deploy repositori ini sebagai aplikasi Node.js pada layanan hosting yang menyediakan **HTTPS** dan **penyimpanan disk persisten**.
2. Atur perintah start menjadi `npm start`, variabel `SIMRS_SYNC_TOKEN` menjadi kode acak panjang, dan `DATA_FILE` ke lokasi pada disk persisten yang disediakan hosting.
3. Buka URL HTTPS aplikasi dari setiap perangkat, lalu masukkan kode sinkronisasi yang sama pada halaman login.
4. Perubahan data akan dikirim ke server dan perangkat lain akan mengambil pembaruan saat membuka atau memuat ulang modul.

> **Penting:** GitHub Pages dan Live Server tidak menjalankan backend ini. Untuk internet, aplikasi harus dibuka melalui URL hosting Node tersebut, bukan URL GitHub Pages atau `file://`. Hosting harus mempertahankan disk persisten; jika penyimpanan hosting bersifat sementara, data dapat hilang saat aplikasi dimulai ulang. Sinkronisasi prototipe menggunakan satu ruang data bersama dan kode akses bersama. Fitur ini hanya untuk data fiktif demo, bukan data pasien nyata.

Jika dua perangkat menyimpan perubahan pada waktu yang sama, server dapat menolak perubahan yang memakai revisi lama. Muat ulang halaman untuk mengambil data terbaru sebelum mencoba kembali.

## Akun demo

| Username | Password | Peran tampilan |
|---|---|---|
| `admin` | `admin123` | Administrator |
| `dokter` | `dokter123` | Dokter |
| `perawat` | `perawat123` | Perawat |

Akun tersebut tertanam di sisi browser sebagai kredensial demonstrasi. Pemilihan peran bukan kontrol akses yang aman dan tidak boleh dianggap sebagai autentikasi atau otorisasi produksi.

## Teknologi dan struktur proyek

Proyek dibuat dengan HTML, CSS, JavaScript tanpa framework, dan `localStorage` browser.

```text
.
├── index.html              # Halaman masuk
├── README.md               # Panduan proyek
├── assets/
│   ├── css/style.css       # Gaya antarmuka
│   └── js/
│       ├── db.js           # Penyimpanan dan fungsi data lokal
│       └── layout.js       # Navigasi dan tata letak bersama
└── pages/                  # Halaman modul aplikasi
    ├── dashboard.html
    ├── pasien.html
    ├── kunjungan.html
    ├── pemeriksaan.html
    ├── diagnosis.html
    ├── tindakan.html
    ├── resep.html
    ├── riwayat.html
    ├── resume.html
    ├── pencarian.html
    └── laporan.html
```

## Penyimpanan dan pengelolaan data

- Tanpa kode sinkronisasi, data tersimpan di `localStorage` pada browser dan perangkat yang digunakan.
- Dengan backend Node aktif dan kode sinkronisasi yang benar, data demo dikirim ke server untuk dipakai bersama oleh perangkat lain.
- Menghapus data situs/browser dapat menghapus data demo setempat.
- Gunakan fitur cadangan JSON di modul laporan sebelum mencoba pemulihan data atau berpindah browser. Cadangan ini juga berguna sebelum memperbarui data bersama.
- Ekspor CSV digunakan untuk mengunduh ringkasan data yang tersedia di modul laporan.
- Data seed/contoh dapat dimuat untuk kebutuhan demonstrasi; jangan menganggapnya sebagai data pasien nyata.

## Batasan dan keamanan

- Ini adalah **prototipe akademik**, bukan perangkat lunak untuk mendiagnosis, meresepkan, atau mengambil keputusan medis.
- Gunakan data sintetis/fiktif saja. Jangan masukkan nama, NIK, alamat, diagnosis, resep, atau informasi kesehatan orang sungguhan.
- Login dan peran masih simulasi di browser. Kode sinkronisasi melindungi API demo, tetapi semua perangkat pemegang kode berbagi satu kumpulan data tanpa akun pengguna terpisah atau audit log.
- Backend menyimpan data ke berkas JSON pada disk hosting. Gunakan hanya dengan kode akses yang dibagikan terbatas, HTTPS, dan data sintetis; ini belum memiliki perlindungan atau tata kelola yang layak untuk data klinis.
- Kredensial demo terlihat di kode dan tidak memiliki perlindungan keamanan yang layak untuk produksi.
- Saran ICD-10 dan peringatan alergi hanya mendukung simulasi. Aplikasi tidak memvalidasi keputusan klinis, dosis, interaksi obat, kandungan obat, atau reaksi silang.
- Jangan gunakan hasil aplikasi sebagai rekam medis resmi atau dasar pelayanan pasien.

## Tim pengembang

| Nama | NRP | Kontribusi |
|---|---:|---|
| Andhika Rastra Negara | 5049231115 | Frontend dan logika inti |
| MR Hasina Bibi Husen | 5049231058 | Frontend dan modul kunjungan |
| Innez Agnelia Aysa Putri Indraswari | 5049231060 | UI/UX dan modul pemeriksaan |
| Gilbertha Farah Ormanda | 5049231069 | Modul diagnosis dan resep |
| Faiz Arrafi K | 5049231118 | Laporan, pengujian, dan dokumentasi |

**Kelompok C6 — EAS Mata Kuliah Sistem Informasi**

Versi aplikasi: **1.0.0 (demo akademik)**
