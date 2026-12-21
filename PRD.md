# Product Requirements Document (PRD) — Papan Kanban Tugas Mandiri

## 1. Tujuan Produk
Membangun aplikasi manajemen tugas praktikum berbasis React untuk mencatat tugas berprioritas, memfilter status pengerjaan, mencari tugas secara cepat, dan menyimpan data secara otomatis di browser.

## 2. Pembagian Modul Fitur (Iteratif)
### Iterasi 1: `src/components/TaskForm.jsx` (Fondasi Awal)
- Input teks judul tugas (`title`), wajib diisi, maksimal 60 karakter.
- Dropdown prioritas (`priority`): `"Rendah"`, `"Sedang"`, atau `"Tinggi"`.
- Tombol submit nonaktif (`disabled`) jika judul kosong atau lebih dari 60 karakter.
- Saat dikirim, memanggil prop `onAddTask(newTask)` lalu mengosongkan input.

### Iterasi 2: `src/components/TaskList.jsx` (Fitur Lanjutan via Pull Request)
- Menerima props: `tasks`, `onToggleTask`, dan `onDeleteTask`.
- Menyediakan 3 tombol filter lokal: `"Semua"`, `"Aktif"`, dan `"Selesai"`.
- Menampilkan badge warna prioritas (`Tinggi` merah, `Sedang` kuning, `Rendah` hijau).
- Menampilkan pesan informatif jika daftar tugas pada filter tersebut kosong.

### Iterasi 3: Fitur Pencarian Tugas (Search Bar)
- Input pencarian teks real-time (`case-insensitive`, di-trim) untuk menyaring tugas berdasarkan `title`.
- Berjalan berdampingan dengan filter status (`Semua`, `Aktif`, `Selesai`).
- Menyediakan tombol/cara cepat untuk mengosongkan kata kunci pencarian.
- Menampilkan pesan informatif jika tidak ada tugas yang cocok dengan kata kunci dan filter aktif.

## 3. Kontrak Struktur Data (WAJIB DIPATUHI AI & PENGEMBANG)
State array `tasks` di `src/App.jsx` menyimpan objek dengan kunci persis berikut:
```json
{
  "id": 1734230000000,
  "title": "Menyusun dokumen PRD proyek",
  "priority": "Tinggi",
  "completed": false
}