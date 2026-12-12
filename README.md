# SIMRS RME — Rekam Medis Elektronik

## Tentang aplikasi ini

SIMRS RME adalah aplikasi web sederhana untuk memperagakan alur kerja rekam medis elektronik di rumah sakit. Aplikasi ini dibuat oleh **Kelompok C6** sebagai proyek akademik Mata Kuliah Sistem Informasi.

> **Baca sebelum mencoba:** aplikasi ini hanya untuk belajar dan demonstrasi. Semua data harus fiktif. Aplikasi belum aman atau layak dipakai untuk mengelola pasien sungguhan, membantu keputusan medis, atau menggantikan sistem rumah sakit.

## Demo online terbaru

Buka [SIMRS RME versi online](https://simrs-rme-kelompokc6.5049231069.workers.dev/). Masuk dengan akun demo di bagian **Akun untuk demo**, lalu masukkan kode sinkronisasi berikut agar data masuk ke penyimpanan bersama:

```text
02d51e55f2018fbb610d923e5f19f4aba5f42b21505b9d58ae48a326314263bf
```

Kode ini dipublikasikan untuk kebutuhan demonstrasi. Siapa pun dapat memakainya untuk membaca dan mengubah data demo bersama. Gunakan hanya data fiktif; jangan pernah memasukkan data pasien sungguhan.

## Daftar isi

- [Demo online terbaru](#demo-online-terbaru)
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

Akun di atas hanya akun contoh untuk demo. Setelah mengisi username dan kata sandi akun `dokter`, pilih nama dokter sebelum masuk ke Dashboard. Administrator mengelola pasien dan kunjungan serta dapat memindahkan penugasan poli atau dokter. Dokter mengerjakan pemeriksaan dan diagnosis hanya untuk pasien/kunjungan yang ditugaskan kepadanya; catatan dan riwayat klinis dokter lain tidak ditampilkan. Perawat membantu registrasi, alur kunjungan, dan pencatatan pemeriksaan dasar sesuai perannya.

Pembagian akses ini disimulasikan melalui antarmuka aplikasi, belum ditegakkan sebagai otorisasi per pengguna di server. Karena itu sistem masih prototipe dan hanya boleh memakai data fiktif.

## Penyimpanan data

### Mode lokal

Jika kolom **Kode sinkronisasi** dikosongkan saat login, data disimpan di penyimpanan browser (`localStorage`) pada perangkat itu. Sesi login disimpan per tab agar tiga tab dapat menampilkan akun demo yang berbeda. Data lokal tidak otomatis ikut berpindah ketika Anda membuka aplikasi di perangkat atau browser lain. Menghapus data situs/browser dapat menghapus data tersebut.

### Mode bersama dengan server

Jika aplikasi dibuka dari server Node.js dan kode sinkronisasi yang benar dimasukkan, data demo dibagikan melalui server itu. Semua perangkat yang memakai server dan kode sama melihat kumpulan data yang sama. Perangkat lain mengambil perubahan secara berkala; muat ulang halaman bila perubahan belum terlihat.

## Mengaktifkan sinkronisasi antarperangkat

### Menggunakan demo online

1. Buka [SIMRS RME versi online](https://simrs-rme-kelompokc6.5049231069.workers.dev/) di setiap perangkat.
2. Masuk dengan akun demo.
3. Isi kode sinkronisasi publik yang tercantum pada bagian [Demo online terbaru](#demo-online-terbaru).
4. Semua perangkat yang menggunakan alamat dan kode yang sama mengakses data bersama di Cloudflare D1. Perubahan tersimpan pada server dan akan muncul saat halaman menyegarkan datanya.

### Cara hosting saat ini

Aplikasi online berjalan pada **Cloudflare Workers**; data bersama disimpan di database **Cloudflare D1**. Worker aktif menggunakan alamat di atas dan binding database bernama `DB` yang terhubung ke `simrs-rme-data`. Secret `SIMRS_SYNC_TOKEN` berada di **Settings → Bindings → Runtime variables and secrets → Production**. Repositori deployment terhubung ke `Gilbertha069/simrs-rme-kelompokC6`, branch `main`; commit baru pada branch tersebut memulai deployment. Setelah mengubah secret atau konfigurasi Worker, tunggu deployment berstatus **Ready** sebelum mencoba kembali.

README ini bersifat publik dan kode demo di atas sengaja dibagikan. Siapa pun yang melihat kode dapat membaca serta mengubah data demo bersama. Jangan gunakan data pribadi atau kesehatan nyata. Jika kode perlu diganti, buat token baru, ganti secret `SIMRS_SYNC_TOKEN` pada Runtime Production, deploy Worker, lalu perbarui token pada README agar keduanya tetap sama.

### Menjalankan server lokal sendiri

Untuk demo lokal yang tidak menggunakan Worker online, pasang Node.js versi 20 atau lebih baru. Buka folder proyek di Terminal dan jalankan:

```bash
SIMRS_SYNC_TOKEN="buat-kode-acak-sendiri" npm start
```

Buka `http://localhost:3000`. Perangkat lain hanya dapat terhubung jika server komputer dapat dijangkau dari perangkat tersebut; `localhost` hanya menunjuk ke komputer yang sedang digunakan. Mode ini menyimpan data pada server lokal dan terpisah dari data Worker online.

### Penyimpanan bersama dan batasan

Data demo online tersimpan di D1 dan tetap ada setelah browser ditutup; tidak otomatis dihapus mingguan atau bulanan. Buat cadangan melalui menu **Laporan** sebelum menguji pemulihan atau menghapus data. Jika dua perangkat menyimpan perubahan bersamaan pada versi yang sama, salah satu perubahan mungkin ditolak; segarkan halaman lalu ulangi perubahan yang belum tersimpan.

Token sinkronisasi adalah satu kunci bersama, bukan akun individu. Server saat ini tidak mengautentikasi identitas dan kewenangan administrator, dokter, atau perawat. Pembatasan tampilan berdasarkan peran/dokter di aplikasi dapat dilewati oleh pengguna teknis, sehingga belum cukup untuk melindungi data pasien sungguhan.

## Cadangkan dan pulihkan data

1. Buka menu **Laporan**.
2. Pilih **Backup JSON** untuk mengunduh cadangan lengkap yang didukung aplikasi.
3. Simpan berkas cadangan di tempat yang aman.
4. Untuk memulihkan, pilih **Restore JSON** dan pilih berkas cadangan yang sesuai.
5. Untuk mengunduh daftar tertentu, gunakan tombol ekspor CSV pasien atau kunjungan.

Pemulihan mengganti data sesuai isi cadangan. Buat cadangan terbaru sebelum memulihkan data, terutama saat menggunakan sinkronisasi bersama.

## Teknologi dan susunan berkas

Aplikasi antarmuka dibuat menggunakan **HTML, CSS, dan JavaScript** tanpa framework. Mode lokal menyimpan data pada `localStorage` browser. Server lokal memakai **Node.js**; hosting gratis memakai **Cloudflare Workers**, API pada `functions/api/state.js`, dan **D1** untuk sinkronisasi lintas perangkat.

```text
.
├── index.html              # Halaman login
├── server.mjs              # Server lokal dan API sinkronisasi JSON
├── worker.js               # Worker untuk aset web dan API
├── functions/api/state.js  # API sinkronisasi dan penyimpanan D1
├── migrations/             # SQL untuk membuat tabel D1
├── build-pages.mjs         # Menyiapkan berkas statis
├── wrangler.jsonc          # Konfigurasi Cloudflare Worker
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
- Sinkronisasi demo online menyimpan data di D1 melalui Cloudflare Worker. Gunakan hanya untuk data fiktif.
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
