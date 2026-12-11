# SIMRS RME — Rekam Medis Elektronik

## Tentang aplikasi ini

SIMRS RME adalah aplikasi web sederhana untuk memperagakan alur kerja rekam medis elektronik di rumah sakit. Aplikasi ini dibuat oleh **Kelompok C6** sebagai proyek akademik Mata Kuliah Sistem Informasi.

> **Baca sebelum mencoba:** aplikasi ini hanya untuk belajar dan demonstrasi. Semua data harus fiktif. Aplikasi belum aman atau layak dipakai untuk mengelola pasien sungguhan, membantu keputusan medis, atau menggantikan sistem rumah sakit.

## Daftar isi

- [Fitur aplikasi](#fitur-aplikasi)
- [Cara mencoba aplikasi](#cara-mencoba-aplikasi)
- [Alur demo yang disarankan](#alur-demo-yang-disarankan)
- [Akun untuk demo](#akun-untuk-demo)
- [Penyimpanan data](#penyimpanan-data)
- [Mengaktifkan sinkronisasi antarperangkat](#mengaktifkan-sinkronisasi-antarperangkat)
- [Cadangkan dan pulihkan data](#cadangkan-dan-pulihkan-data)
- [Teknologi dan susunan berkas](#teknologi-dan-susunan-berkas)
- [Batasan dan keamanan](#batasan-dan-keamanan)
- [Anggota kelompok](#anggota-kelompok)

## Fitur aplikasi

| Menu | Yang dapat dilakukan |
|---|---|
| **Dashboard** | Melihat ringkasan pasien dan kunjungan, aktivitas terbaru, dan pintasan ke menu lain. |
| **Data Pasien** | Menambah, mencari, melihat, mengubah, dan menghapus data pasien fiktif. Catatan alergi dapat disimpan untuk kebutuhan simulasi. |
| **Registrasi Kunjungan** | Mencatat tanggal kunjungan, pasien, poli, dokter, keluhan, cara pembayaran, dan status kunjungan. |
| **Pemeriksaan** | Menyimpan hasil pemeriksaan, termasuk tanda vital yang dicatat dalam formulir. |
| **Diagnosis** | Mencatat diagnosis pada kunjungan. Daftar saran kode ICD-10 hanya membantu demonstrasi dan bukan validasi klinis. |
| **Tindakan Medis** | Mencatat tindakan yang dilakukan pada kunjungan pasien. |
| **Resep Obat** | Mencatat obat, aturan pakai, dan status resep. Aplikasi menampilkan peringatan bila ada catatan alergi pada data pasien. Peringatan ini bukan pemeriksaan keamanan obat. |
| **Riwayat Medis** | Meninjau catatan pelayanan pasien yang tersimpan dalam aplikasi. |
| **Resume Medis** | Membuat, melihat, mengubah, dan mencetak ringkasan pelayanan, seperti diagnosis, tindakan, resep/terapi, dan status pulang. |
| **Pencarian** | Menemukan data pasien dan informasi yang tersedia di aplikasi. |
| **Laporan** | Melihat ringkasan dan grafik, menyaring periode, mengunduh data pasien atau kunjungan sebagai CSV, mencadangkan atau memulihkan data JSON, dan mencetak laporan. |

## Cara mencoba aplikasi

### Yang perlu disiapkan

- Komputer dengan browser modern, misalnya Safari, Chrome, atau Firefox.
- Visual Studio Code.
- Ekstensi **Live Server** untuk menjalankan demo lokal.
- Untuk menjalankan server sinkronisasi sendiri, diperlukan **Node.js versi 20 atau lebih baru**.

### Buka proyek di komputer

1. Unduh proyek dari halaman [GitHub SIMRS RME](https://github.com/AndhikaRastra/simrs-rme-kelompokC6): pilih **Code → Download ZIP**, lalu ekstrak berkasnya. Jika sudah memakai Git, klon dengan perintah:

   ```bash
   git clone https://github.com/AndhikaRastra/simrs-rme-kelompokC6.git
   ```

2. Di Visual Studio Code, pilih **File → Open Folder**, lalu buka folder proyek yang berisi `index.html`, `assets`, dan `pages`.
3. Di panel Explorer, klik kanan `index.html` dan pilih **Open with Live Server**. Browser akan membuka halaman login.
4. Gunakan salah satu akun demo di bawah ini.

> Live Server hanya menjalankan demo pada komputer Anda. Data lokal disimpan pada browser tersebut; membuka aplikasi di komputer atau browser lain tidak otomatis membagikan data.

## Alur demo yang disarankan

Untuk memperlihatkan hubungan antar menu, ikuti urutan ini:

1. Masuk menggunakan akun demo.
2. Buka **Data Pasien**, lalu tambahkan pasien dengan nama dan informasi fiktif. Catatan alergi boleh diisi sebagai contoh.
3. Buka **Registrasi Kunjungan**, pilih pasien tadi, lalu isi poli, dokter, keluhan, dan cara pembayaran.
4. Catat hasil di menu **Pemeriksaan**.
5. Tambahkan diagnosis untuk kunjungan tersebut di menu **Diagnosis**.
6. Jika diperlukan untuk demo, catat tindakan medis dan resep. Periksa bahwa peringatan alergi muncul ketika pasien memiliki catatan alergi.
7. Buka **Riwayat Medis** untuk melihat rangkaian catatan pasien.
8. Buat **Resume Medis**, lalu buka atau cetak resume tersebut.
9. Akhiri dengan **Dashboard** atau **Laporan** untuk melihat ringkasan kegiatan.

## Akun untuk demo

| Nama pengguna | Kata sandi | Peran tampilan |
|---|---|---|
| `admin` | `admin123` | Administrator |
| `dokter` | `dokter123` | Dokter |
| `perawat` | `perawat123` | Perawat |

Akun ini hanya akun contoh untuk demo. Peran ditentukan oleh akun, bukan dipilih terpisah. Setelah mengisi username dan kata sandi akun `dokter`, pilih nama dokter pada langkah berikutnya sebelum masuk ke Dashboard. Nama pilihan otomatis digunakan sebagai pencatat di formulir klinis. Dokter hanya dapat membuat, mengubah, atau menghapus pemeriksaan dan diagnosis pada kunjungan yang ditugaskan kepadanya. Dokter tetap dapat melihat seluruh riwayat dan hasil pemeriksaan, termasuk catatan dokter lain. Administrator mengelola data pasien, kunjungan, dan laporan; perawat mengelola kunjungan serta catatan pemeriksaan dasar dan dapat melihat informasi pasien/riwayat yang diperlukan.

Pembatasan peran di versi ini diterapkan di sisi antarmuka/browser. Ini membantu memperagakan pembagian tugas, tetapi belum menjadi kontrol keamanan untuk penggunaan klinis: data demo tetap berada di browser dan API sinkronisasi saat ini memakai satu kode bersama, bukan akun dengan pemeriksaan hak akses server.

## Penyimpanan data

### Mode lokal

Jika kolom **Kode sinkronisasi** dikosongkan saat login, data disimpan di penyimpanan browser (`localStorage`) pada perangkat itu. Sesi login disimpan per tab agar tiga tab dapat menampilkan akun demo yang berbeda. Data lokal tidak otomatis ikut berpindah ketika Anda membuka aplikasi di perangkat atau browser lain. Menghapus data situs/browser dapat menghapus data tersebut.

### Mode bersama dengan server

Jika aplikasi dibuka dari server Node.js dan kode sinkronisasi yang benar dimasukkan, data demo dibagikan melalui server itu. Semua perangkat yang memakai server dan kode sama melihat kumpulan data yang sama. Perangkat lain mengambil perubahan secara berkala; muat ulang halaman bila perubahan belum terlihat.

## Mengaktifkan sinkronisasi antarperangkat

Sinkronisasi lewat internet memerlukan server Node.js yang dapat dijangkau semua perangkat. **GitHub Pages dan Live Server tidak menjalankan server sinkronisasi.** Menaruh kode di GitHub saja belum membuat data tersinkron.

### Menjalankan server di komputer sendiri

1. Pasang Node.js versi 20 atau lebih baru.
2. Buka folder proyek melalui Terminal, lalu buat kode akses acak dengan panjang minimal 24 karakter. Contoh macOS/Linux:

   ```bash
   openssl rand -hex 32
   ```

3. Jalankan server dengan kode tersebut:

   ```bash
   SIMRS_SYNC_TOKEN="tempel-kode-acak-di-sini" npm start
   ```

4. Buka `http://localhost:3000` pada komputer yang menjalankan server. Login, lalu masukkan kode sinkronisasi yang sama.
5. Perangkat lain perlu membuka alamat server yang bisa dijangkau dari perangkat itu. `localhost` hanya menunjuk ke perangkat yang sedang dipakai, jadi alamat tersebut tidak dapat digunakan untuk mengakses server komputer dari internet.

### Menyediakan akses lewat internet

Untuk hosting gratis, gunakan **Cloudflare Pages** untuk web dan **D1** untuk data bersama. Saya mengganti API Node.js untuk hosting dengan Pages Function di `functions/api/state.js`. Server Node.js lokal di `server.mjs` tetap tersedia untuk demo di komputer sendiri.

1. Di Cloudflare, buka **Workers & Pages → Create application → Pages → Connect to Git**. Hubungkan repositori `AndhikaRastra/simrs-rme-kelompokC6` pada branch `main`.
2. Pilih **None** sebagai framework; isi build command `npm run build:pages` dan output directory `dist`, lalu deploy.
3. Buat database D1 bernama `simrs-rme-data`. Buka tab Console database dan jalankan isi `migrations/0001_shared_state.sql` satu kali.
4. Pada proyek Pages, buka **Settings → Functions → D1 database bindings**. Tambahkan binding dengan variable name `DB` dan pilih database `simrs-rme-data`. Simpan lalu jalankan ulang deployment.
5. Di **Settings → Variables and Secrets**, tambahkan secret `SIMRS_SYNC_TOKEN` berisi kode acak minimal 24 karakter, misalnya hasil perintah `openssl rand -hex 32`. Masukkan kode yang sama saat login dari semua perangkat. Simpan kode ini secara pribadi, jangan di GitHub.
6. Setelah deploy selesai, anggota kelompok membuka alamat `*.pages.dev` yang sama dan memakai kode sinkronisasi tersebut.

Cloudflare Free menyediakan D1 sampai 500 MB per database, kuota 5 juta baris dibaca dan 100 ribu baris ditulis per hari. Pages Functions juga memiliki batas permintaan harian pada paket gratis; saat kuota terlampaui, layanan sinkronisasi bisa berhenti sampai kuota direset. Lihat [batas D1](https://developers.cloudflare.com/d1/platform/limits/) dan [kuota Pages Functions](https://developers.cloudflare.com/pages/functions/pricing/).

Kode sinkronisasi adalah kunci bersama API demo. Siapa pun yang memilikinya dapat membaca dan mengubah data bersama. Bila dua perangkat menyimpan perubahan berdasarkan revisi yang sama, server menolak salah satu perubahan; muat ulang halaman untuk mengambil versi terbaru lalu ulangi perubahan. Pembatasan peran dan dokter pada versi ini diterapkan di browser, bukan kontrol otorisasi server. Gunakan data fiktif saja; jangan masukkan data pasien sungguhan. Untuk sistem klinis sungguhan, diperlukan login per pengguna, pemeriksaan hak akses di server, dan penyimpanan basis data yang sesuai.

## Cadangkan dan pulihkan data

1. Buka menu **Laporan**.
2. Pilih **Backup JSON** untuk mengunduh cadangan lengkap yang didukung aplikasi.
3. Simpan berkas cadangan di tempat yang aman.
4. Untuk memulihkan, pilih **Restore JSON** dan pilih berkas cadangan yang sesuai.
5. Untuk mengunduh daftar tertentu, gunakan tombol ekspor CSV pasien atau kunjungan.

Pemulihan mengganti data sesuai isi cadangan. Buat cadangan terbaru sebelum memulihkan data, terutama saat menggunakan sinkronisasi bersama.

## Teknologi dan susunan berkas

Aplikasi antarmuka dibuat menggunakan **HTML, CSS, dan JavaScript** tanpa framework. Mode lokal menyimpan data pada `localStorage` browser. Demo lokal menggunakan **Node.js** dan berkas JSON; hosting gratis memakai **Cloudflare Pages Functions** dan **D1** untuk sinkronisasi lintas perangkat.

```text
.
├── index.html              # Halaman login
├── server.mjs              # Server lokal dan API sinkronisasi JSON
├── functions/api/state.js  # API sinkronisasi Cloudflare Pages
├── migrations/             # SQL untuk membuat tabel D1
├── build-pages.mjs         # Menyiapkan berkas statis untuk Pages
├── package.json            # Perintah dan kebutuhan Node.js
├── README.md               # Panduan proyek ini
├── assets/
│   ├── css/style.css       # Tampilan halaman
│   └── js/
│       ├── db.js           # Data lokal dan komunikasi sinkronisasi
│       └── layout.js       # Navigasi dan tata letak menu
└── pages/                  # Halaman setiap menu aplikasi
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

## Batasan dan keamanan

- Ini prototipe akademik, bukan aplikasi rumah sakit siap pakai. Jangan gunakan untuk pelayanan pasien atau keputusan klinis.
- **Jangan masukkan data pribadi atau kesehatan orang sungguhan.** Gunakan nama, nomor rekam medis, diagnosis, alergi, dan resep fiktif.
- Login dan peran hanya simulasi. Username dan kata sandi dapat dilihat di kode aplikasi.
- Kode sinkronisasi hanya kunci sederhana yang dipakai bersama. Tidak ada akun terpisah untuk tiap pengguna, pencatatan audit, atau pengaturan hak akses yang layak untuk data klinis.
- Sinkronisasi demo online menyimpan data di D1 melalui API Cloudflare Pages. Gunakan hanya untuk data fiktif.
- Peringatan alergi dan saran kode diagnosis tidak memeriksa interaksi obat, dosis, reaksi silang, ketepatan diagnosis, atau kelayakan tindakan.

## Anggota kelompok

| Nama | NRP | Kontribusi |
|---|---:|---|
| Andhika Rastra Negara | 5049231115 | Frontend dan logika inti |
| MR Hasina Bibi Husen | 5049231058 | Frontend dan modul kunjungan |
| Innez Agnelia Aysa Putri Indraswari | 5049231060 | UI/UX dan modul pemeriksaan |
| Gilbertha Farah Ormanda | 5049231069 | Modul diagnosis dan resep |
| Faiz Arrafi K | 5049231118 | Laporan, pengujian, dan dokumentasi |

**Kelompok C6 — EAS Mata Kuliah Sistem Informasi**
Versi demo: **1.0.0**
