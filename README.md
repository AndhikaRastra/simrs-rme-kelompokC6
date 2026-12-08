# SIMRS RME — Rekam Medis Elektronik

**Versi:** 1.0.0 (demo akademik)  
**Identitas fasilitas:** belum ditetapkan; nama tampilan saat ini adalah SIMRS RME.

> Proyek EAS Mata Kuliah Sistem Informasi — **Kelompok C6**

## Anggota Kelompok C6

| Nama | NRP | Peran |
|---|---:|---|
| Andhika Rastra Negara | 5049231115 | Frontend & Core Logic |
| MR Hasina Bibi Husen | 5049231058 | Frontend & Modul Kunjungan |
| Innez Agnelia Aysa Putri Indraswari | 5049231060 | UI/UX & Modul Pemeriksaan |
| Gilbertha Farah Ormanda | 5049231069 | Modul Diagnosis & Resep |
| Faiz Arrafi K | 5049231118 | Laporan, Pengujian & Dokumentasi |

## Tentang aplikasi

SIMRS RME adalah prototipe web akademik untuk mendemonstrasikan alur pencatatan rekam medis: data pasien, kunjungan, pemeriksaan, diagnosis, tindakan, resep, riwayat, dan resume medis. Aplikasi ini berjalan di browser tanpa backend; data disimpan di `localStorage` perangkat setempat.

## Cara menjalankan

1. Unduh atau klon repositori, lalu buka folder proyek di Visual Studio Code.
2. Jalankan `index.html` dengan ekstensi Live Server (klik kanan berkas → Open with Live Server).
3. Masuk dengan akun demo berikut:

| Username | Password | Peran |
|---|---|---|
| `admin` | `admin123` | Administrator |
| `dokter` | `dokter123` | Dokter |
| `perawat` | `perawat123` | Perawat |

Akun demo tertanam di kode dan hanya untuk demonstrasi; autentikasi tidak memakai server.

## Modul

- **Dashboard:** statistik, aktivitas terbaru, dan akses cepat ke modul.
- **Pasien & kunjungan:** data identitas, pendaftaran poli, dokter, dan status antrean.
- **Pemeriksaan & diagnosis:** catatan klinis, tanda vital, IMT, dan pilihan diagnosis ICD-10.
- **Tindakan & resep:** resep ditautkan ke diagnosis pasien pada kunjungan yang sama; sistem juga menampilkan peringatan alergi yang tercatat.
- **Riwayat & resume:** timeline rekam medis, ringkasan otomatis, pratinjau, dan cetak.
- **Laporan:** ringkasan statistik, ekspor CSV, dan backup/restore JSON.

## Teknologi

HTML, CSS, JavaScript (Vanilla), dan penyimpanan browser `localStorage`.

## Batasan penggunaan

- Ini simulasi akademik, bukan sistem untuk pelayanan atau keputusan klinis.
- Gunakan hanya data fiktif. Jangan masukkan nama, NIK, diagnosis, atau informasi kesehatan orang sungguhan.
- Data tersimpan hanya di browser/perangkat setempat dan tidak tersinkronisasi otomatis.
- Aplikasi belum memiliki backend, kontrol akses server, audit log, atau perlindungan data produksi. Jangan gunakan untuk menyimpan rekam medis nyata.
- Nama rumah sakit/fasilitas belum diberikan sehingga identitas fasilitas belum dicantumkan.
