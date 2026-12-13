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

Akun ini hanya akun contoh untuk demo. Peran ditentukan oleh akun. Setelah mengisi username dan kata sandi akun `dokter`, pilih nama dokter sebelum masuk. Tiap nama dokter dibatasi ke poli sesuai spesialisasinya; dokter hanya dapat melihat pasien, kunjungan, dan catatan dalam penugasannya sendiri. Dokter lain tidak dapat melihat riwayat klinis tersebut. Administrator mengelola identitas pasien, registrasi kunjungan, laporan, serta pemindahan poli dan dokter. Perawat demo bertugas di Poli Umum dan hanya dapat melihat kunjungan poli tersebut serta mencatat pemeriksaan dasar. Status pelayanan dapat diperbarui petugas yang menangani, sedangkan pengubahan poli atau dokter hanya untuk administrator.

Saat memakai server online, server memeriksa akun, membuat sesi bertanda tangan yang berlaku 8 jam, lalu membatasi data dan perubahan berdasarkan peran. Kode bersama di bawah ini hanya membuka akses ke demo; kode tersebut tidak memberi izin untuk melewati pembatasan role di API. Mode lokal tanpa kode sinkronisasi tetap hanya simulasi berbasis browser.

## Penyimpanan data

### Mode lokal

Jika kolom **Kode sinkronisasi** dikosongkan saat login, data disimpan di penyimpanan browser (`localStorage`) pada perangkat itu. Sesi login disimpan per tab agar beberapa tab dapat menampilkan akun demo yang berbeda. Data lokal tidak otomatis ikut berpindah ke perangkat lain. Menghapus data situs/browser dapat menghapus data tersebut.

### Mode bersama dengan server

Jika aplikasi dibuka dari server Node.js atau alamat Worker online dan kode sinkronisasi dimasukkan saat login, data demo dibagikan melalui server dan database yang sama. Tiap perangkat menerima data yang diizinkan untuk role-nya. Perangkat lain mengambil perubahan secara berkala; perubahan baru dapat terlihat setelah halaman dimuat ulang.

## Mengaktifkan sinkronisasi antarperangkat

Sinkronisasi lewat internet memerlukan server Node.js yang dapat dijangkau semua perangkat. **GitHub Pages dan Live Server tidak menjalankan server sinkronisasi.** Menaruh kode di GitHub saja belum membuat data tersinkron.

### Menjalankan server di komputer sendiri

1. Pasang Node.js versi 20 atau lebih baru.
2. Buka folder proyek melalui Terminal, lalu buat kode akses acak dengan panjang minimal 24 karakter. Contoh macOS/Linux:

   ```bash
   openssl rand -hex 32
   ```

3. Buat juga rahasia pribadi untuk penandatanganan sesi. Rahasia ini harus dirahasiakan dan tidak boleh masuk README atau GitHub:

   ```bash
   openssl rand -hex 32
   ```

4. Jalankan server dengan kedua nilai tersebut:

   ```bash
   SIMRS_SYNC_TOKEN="kode-demo" SIMRS_AUTH_SECRET="rahasia-pribadi-64-karakter" npm start
   ```

5. Buka `http://localhost:3000` pada komputer yang menjalankan server. Masukkan kode demo dan login.
6. Perangkat lain perlu membuka alamat server yang bisa dijangkau dari perangkat itu. `localhost` hanya menunjuk ke perangkat yang sedang dipakai, jadi alamat tersebut tidak dapat digunakan untuk mengakses server komputer dari internet.

### Menyediakan akses lewat internet

Untuk hosting gratis, proyek ini memakai **Cloudflare Workers** untuk web dan **D1** untuk data bersama. `worker.js` melayani aset statis dan meneruskan `/api/state` ke handler di `functions/api/state.js`. Berkas `wrangler.jsonc` mengatur Worker dan proses pembuatan aset. Server Node.js lokal di `server.mjs` tetap tersedia untuk demo di komputer sendiri.

1. Buka demo online: [SIMRS RME Kelompok C6](https://simrs-rme-kelompokc6.5049231069.workers.dev/). Untuk memperbarui hosting, Worker **simrs-rme-kelompokc6** perlu terhubung ke repositori `Gilbertha069/simrs-rme-kelompokC6` pada branch `main`. Build command boleh dikosongkan; `wrangler.jsonc` menjalankan `node build-pages.mjs` sebelum deploy. Deploy command `npx wrangler deploy`.
2. Buat database D1 bernama `simrs-rme-data`. Buka Console database dan jalankan isi `migrations/0001_shared_state.sql` satu kali.
3. Pada Worker, buka **Settings → Bindings → Add → D1 database**. Isi variable name `DB`, lalu pilih database `simrs-rme-data`. Simpan perubahan.
4. Di **Settings → Variables and Secrets → Runtime → Production**, isi dua secret berikut. Pilih jenis **Secret** untuk keduanya:

   - `SIMRS_SYNC_TOKEN`: kode demo publik. Nilainya harus sama persis dengan yang dimasukkan saat login:

   ```text
   SIMRS-C6-DEMO-SINKRON-2026-KUNCI
   ```

   - `SIMRS_AUTH_SECRET`: rahasia pribadi acak minimal 32 karakter. Buat dengan `openssl rand -hex 32`. Jangan bagikan dan jangan masukkan ke README atau GitHub.

   Kode demo publik sengaja dicantumkan agar dosen dan kelompok dapat mencoba. Siapa pun yang membaca README dapat masuk ke akun demo, jadi gunakan data fiktif saja.
5. Simpan perubahan secret. Jalankan deployment terbaru dari branch `main` agar fungsi login dan otorisasi baru aktif. Bila mengubah secret Runtime setelah deployment, redeploy versi Worker dari halaman **Deployments**.
6. Dosen dan anggota kelompok membuka alamat Worker di atas, memilih akun/peran, lalu memasukkan kode demo publik. Akun dokter meminta pemilihan dokter setelah kredensial diperiksa.

Cloudflare Free menyediakan kuota untuk Worker dan D1; batas dapat berubah, jadi lihat [batas D1](https://developers.cloudflare.com/d1/platform/limits/) dan [harga Worker](https://developers.cloudflare.com/workers/platform/pricing/). Jika kuota habis, sinkronisasi dapat berhenti sementara.

API online menerapkan aturan role di server: administrator mengelola identitas pasien dan penugasan kunjungan/poli, dokter hanya menerima pasien serta catatan pada kunjungan yang ditugaskan kepadanya, dan perawat demo hanya menerima kunjungan Poli Umum serta dapat mencatat pemeriksaan. Server membatasi perubahan dokter/perawat dan menolak pemindahan poli/dokter dari akun non-admin. Namun semua akun demo dan kodenya memang dipublikasikan di README, sehingga siapa pun dapat berpura-pura menjadi salah satu akun demo. Ini **bukan perlindungan privasi untuk data klinis sungguhan**. Gunakan data fiktif saja.

## Cadangkan dan pulihkan data

1. Buka menu **Laporan**.
2. Pilih **Backup JSON** untuk mengunduh cadangan lengkap yang didukung aplikasi.
3. Simpan berkas cadangan di tempat yang aman.
4. Untuk memulihkan, pilih **Restore JSON** dan pilih berkas cadangan yang sesuai.
5. Untuk mengunduh daftar tertentu, gunakan tombol ekspor CSV pasien atau kunjungan.

Pemulihan mengganti data sesuai isi cadangan. Buat cadangan terbaru sebelum memulihkan data, terutama saat menggunakan sinkronisasi bersama.

## Teknologi dan susunan berkas

Aplikasi antarmuka dibuat menggunakan **HTML, CSS, dan JavaScript** tanpa framework. Mode lokal menyimpan data pada `localStorage` browser. Demo lokal menggunakan **Node.js** dan berkas JSON; hosting gratis memakai **Cloudflare Workers**, **Workers Static Assets**, dan **D1** untuk sinkronisasi lintas perangkat.

```text
.
├── index.html              # Halaman login
├── server.mjs              # Server lokal dan API sinkronisasi JSON
├── worker.js               # Entry point Cloudflare Worker
├── wrangler.jsonc           # Konfigurasi Worker, aset, dan proses build
├── functions/api/auth.js   # Login demo dan penerbitan sesi bertanda tangan
├── functions/api/access.js # Pemeriksaan sesi dan izin role di server
├── functions/api/state.js  # Sinkronisasi D1 dengan filter dan aturan perubahan role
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
- Username, kata sandi, dan kode demo dibagikan untuk keperluan demonstrasi; jangan menganggapnya identitas nyata atau akun pribadi.
- Server online menegakkan batas data dan perubahan per role, tetapi akun demo bersifat publik dan tidak menyediakan audit pengguna yang dapat dipercaya.
- Sinkronisasi demo online menyimpan data di D1 melalui API Cloudflare Worker. Gunakan hanya untuk data fiktif.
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
