# Velonexa

**Kenalan dengan Velonexa: tempat untuk berbagi cerita, menemukan hal baru, dan tetap terhubung dengan komunitas.**

Bayangkan satu platform sosial yang bikin pengguna gampang mengikuti obrolan, berbagi konten, dan menemukan orang-orang dengan minat yang sama. Itulah yang ingin dibangun Velonexa pengalaman sosial yang praktis, seru dijelajahi, dan nyaman dipakai lewat web.

## Apa yang bisa dilakukan di Velonexa?

- **Berbagi dan ngobrol lewat feed** — buat postingan, kasih like, tulis komentar, atau simpan konten yang ingin dilihat lagi.
- **Cari inspirasi dan orang baru** — jelajahi konten, cari pengguna, dan lihat rekomendasi akun.
- **Bangun koneksi** — ikuti pengguna lain, kunjungi profil mereka, dan kelola profilmu sendiri.
- **Tetap terhubung** — kirim pesan dan cek notifikasi aktivitas terbaru.
- **Jelajahi lebih banyak** — buka reels dan atur preferensi akun atau profil.
- **Mulai dengan mudah** — pengguna bisa mendaftar atau masuk ke akun mereka.

## Dibangun dengan teknologi apa?

| Area | Teknologi |
| --- | --- |
| UI | React 19, TypeScript |
| Build dan development server | Vite 6 |
| Styling | Tailwind CSS 4 |
| Navigasi | React Router 7 |
| State management | Zustand |
| Integrasi HTTP | Axios |
| Komunikasi real-time | Socket.IO Client |
| Animasi dan ikon | Framer Motion, React Icons |
| Utilitas UI | React Toastify, React Spinners |
| Utilitas tanggal dan token | Day.js, jwt-decode |
| Kualitas kode | ESLint, TypeScript |

## Susunan project-nya

Struktur project dibuat supaya bagian tampilan, halaman, dan komunikasi ke backend punya tempat masing-masing. Jadi lebih gampang dipahami dan dikembangkan:

```text
src/
├── assets/                 # Aset visual yang diimpor oleh aplikasi
├── components/
│   ├── modal/              # Dialog dan modal
│   ├── partials/           # Bagian UI yang lebih besar, mis. sidebar dan feed
│   └── ui/                 # Komponen UI yang dapat digunakan kembali
├── lib/                    # Infrastruktur dan konfigurasi library, termasuk Axios
├── pages/                  # Halaman dan route aplikasi
│   ├── auth/               # Login dan pendaftaran
│   ├── home/               # Halaman utama
│   ├── layout/             # Layout aplikasi, autentikasi, dan pengaturan
│   ├── _explore/           # Penjelajahan konten
│   ├── _message/           # Pesan
│   ├── _notification/      # Notifikasi
│   ├── _reels/             # Reels
│   ├── _search/            # Pencarian
│   ├── _settings/          # Pengaturan akun dan profil
│   ├── _userDetail/        # Detail profil pengguna
│   └── fallback/           # Halaman route tidak ditemukan
├── services/               # Fungsi akses API per domain fitur
├── skeleton/               # Placeholder saat konten sedang dimuat
├── socket/                 # Koneksi Socket.IO
├── store/                  # State global, termasuk status autentikasi
└── utils/                  # Fungsi bantu, mis. decoding token
```

### Cara kerjanya

Alurnya sederhana: `pages/` mengatur halaman yang dibuka, lalu `components/` menyusun tampilannya. Saat perlu mengambil atau mengirim data, aplikasi memakai Axios dari `lib/` dan fungsi-fungsi di `services/`. Status login disimpan di `store/`, sementara koneksi pesan real-time ditangani `socket/`. Selama data dimuat, `skeleton/` menampilkan placeholder supaya halaman tidak terasa kosong.

## Mau coba di komputer sendiri?

Pastikan Node.js dan npm sudah terpasang, lalu jalankan:

```bash
npm install
npm run dev
```

## Perintah yang sering dipakai

```bash
npm run dev      # Menjalankan development server
npm run build    # Memeriksa TypeScript dan membuat build produksi
npm run preview  # Meninjau build produksi secara lokal
npm run lint     # Menjalankan ESLint
```
