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

Proyek sudah menyediakan `render.yaml` untuk menyiapkan aplikasi Node.js di Render dengan HTTPS dan disk persisten. Disk ini menyimpan data bersama melewati restart dan deployment. Render mensyaratkan layanan berbayar untuk memasang disk persisten; layanan gratis tidak cocok untuk penyimpanan ini. Lihat [panduan disk persisten Render](https://render.com/docs/disks) dan [referensi Blueprint](https://render.com/docs/blueprint-spec).

1. Pastikan perubahan proyek sudah masuk ke GitHub.
2. Masuk ke Render dengan akun yang dapat mengakses repositori, lalu pilih **New → Blueprint** dan hubungkan repositori `AndhikaRastra/simrs-rme-kelompokC6`.
3. Tinjau `render.yaml`. Blueprint membuat satu web service dengan paket berbayar dan disk 1 GB. Periksa biaya yang ditampilkan Render sebelum menyetujui pembuatan layanan.
4. Render membuat `SIMRS_SYNC_TOKEN` acak secara otomatis dan menyimpan data di `/var/data/simrs-state.json` pada disk persisten. Jangan membagikan token tersebut di repositori atau chat umum.
5. Setelah deploy selesai, salin alamat HTTPS layanan. Semua anggota membuka alamat yang sama dan memasukkan kode sinkronisasi yang sama saat login. Data yang dibuat setelah terhubung akan disinkronkan melalui server.

Kode sinkronisasi adalah kunci bersama API demo. Siapa pun yang memilikinya dapat membaca dan mengubah data bersama. Pembatasan peran dan dokter pada versi ini diterapkan di browser, bukan kontrol otorisasi server. Gunakan data fiktif saja; jangan masukkan data pasien sungguhan. Untuk sistem klinis sungguhan, diperlukan login per pengguna, pemeriksaan hak akses di server, dan penyimpanan basis data yang sesuai.

Kode sinkronisasi berfungsi sebagai kunci bersama untuk API demo. Siapa pun yang memilikinya dapat membaca dan mengubah data bersama. Bila dua perangkat menyimpan perubahan yang sama-sama memakai revisi lama, server menolak salah satunya; muat ulang halaman untuk mengambil versi terbaru lalu ulangi perubahan.

## Cadangkan dan pulihkan data

1. Buka menu **Laporan**.
2. Pilih **Backup JSON** untuk mengunduh cadangan lengkap yang didukung aplikasi.
3. Simpan berkas cadangan di tempat yang aman.
4. Untuk memulihkan, pilih **Restore JSON** dan pilih berkas cadangan yang sesuai.
5. Untuk mengunduh daftar tertentu, gunakan tombol ekspor CSV pasien atau kunjungan.

Pemulihan mengganti data sesuai isi cadangan. Buat cadangan terbaru sebelum memulihkan data, terutama saat menggunakan sinkronisasi bersama.

## Teknologi dan susunan berkas

Aplikasi antarmuka dibuat menggunakan **HTML, CSS, dan JavaScript** tanpa framework. Mode lokal menyimpan data pada `localStorage` browser. Server untuk sinkronisasi dibuat menggunakan **Node.js** dan menyimpan data bersama dalam berkas JSON.

```text
.
├── index.html              # Halaman login
├── server.mjs              # Server web dan API sinkronisasi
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
- Sinkronisasi mengirim data melalui API aplikasi dan menyimpannya di berkas JSON server. Gunakan HTTPS serta penyimpanan persisten, tetapi tetap hanya untuk data demo.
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
