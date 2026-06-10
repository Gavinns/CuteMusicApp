# Panduan Integrasi Spotify

Panduan ini menjelaskan cara menghubungkan cutemusicapp ke akun Spotify kamu. Audio di-stream lewat YouTube (menggunakan yt-dlp).

> **Perhatian — Spotify Premium wajib dimiliki oleh pemilik aplikasi.** Per Februari 2026, Spotify mengharuskan akun yang membuat developer app memiliki langganan Premium aktif. Tanpa itu, API akan mengembalikan error `403 Active premium subscription required for the owner of the app` untuk semua pengguna yang menggunakan aplikasimu — termasuk yang sudah ditambahkan di User Management. Lihat [pengumuman Spotify](https://developer.spotify.com/blog/2026-02-06-update-on-developer-access-and-platform-security) untuk detailnya.

## 1. Buat Aplikasi Spotify

1. Buka [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Klik **Create App**
3. Isi detail aplikasi (nama, deskripsi — bebas aja)
4. Di bagian **Which API/SDKs are you planning to use?**, pilih:
   - **Web API**
5. Klik **Create**

## 2. Konfigurasi Redirect URI

1. Di dashboard aplikasimu, buka **Settings**
2. Di bagian **Redirect URIs**, tambahkan:
```
   http://127.0.0.1:5173/callback
```
3. Klik **Save**

### Catatan penting

- Gunakan `127.0.0.1`, bukan `localhost`. Spotify memperlakukan keduanya secara berbeda.
- Gunakan `http`, bukan `https`.
- Jangan tambahkan garis miring (`/`) di akhir URL.

## 3. Tambahkan Client ID

1. Salin **Client ID** dari dashboard aplikasimu
2. Buat file `.env` di root proyek (gunakan `.env.example` sebagai template):
```
   VITE_SPOTIFY_CLIENT_ID=client_id_kamu_di_sini
```

## 4. Tambahkan Dirimu sebagai Pengguna (Mode Development)

Aplikasi Spotify mulai dalam **Development Mode**, yang membatasi akses API hanya untuk pengguna yang ditambahkan secara eksplisit.

1. Di dashboard aplikasimu, buka **Settings** > **User Management**
2. Tambahkan alamat email yang terhubung ke akun Spotify kamu
3. Simpan

## 5. Jalankan Aplikasinya

```bash
npm install
npm run dev
```

1. Klik ikon pengaturan di player
2. Klik **log in** di bagian Spotify
3. Izinkan aplikasi saat diminta
4. Playlist kamu akan muncul — klik playlist mana saja untuk memuat dan memutarnya

## Cara Kerjanya

cutemusicapp menggunakan Spotify Web API untuk mengambil playlist dan metadata lagu (judul, artis, cover album). Audio kemudian di-stream dari YouTube menggunakan yt-dlp, yang secara otomatis mencari lagu yang sesuai.

## Troubleshooting

### `redirect_uri: Not matching configuration`

Pastikan Spotify Dashboard kamu memiliki URI yang persis seperti ini:
```
http://127.0.0.1:5173/callback
```

### `403 Forbidden` saat mengambil playlist

1. **Langganan Premium di akun pemilik aplikasi.** Per Februari 2026, akun Spotify yang membuat developer app harus memiliki Premium aktif. Cek error-nya di DevTools — kalau tertulis `Active premium subscription required for the owner of the app`, itu penyebabnya. Lihat [pengumumannya](https://developer.spotify.com/blog/2026-02-06-update-on-developer-access-and-platform-security).
2. **Tambahkan dirimu di User Management.** Buka Settings > User Management di dashboard aplikasimu dan tambahkan email Spotify kamu.
3. **Token kedaluwarsa.** Buka DevTools, jalankan `localStorage.clear()`, muat ulang halaman, lalu login lagi.

### `Not authenticated with Spotify`

Logout lewat panel pengaturan, lalu login kembali.

### Audio tidak bisa diputar

Pastikan `yt-dlp` sudah terinstal di sistemmu atau sudah disertakan lewat `yt-dlp-exec` di dependensi proyek.