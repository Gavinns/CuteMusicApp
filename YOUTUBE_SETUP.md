# Panduan Integrasi YouTube
Gavin Music mendukung dua cara menggunakan YouTube:

1. **URL playlist publik** — tempel link playlist YouTube mana saja. **Tanpa login, tanpa API key, tanpa langganan.** Langsung bisa dipakai tanpa setup apapun.
2. **Playlist sendiri** — login dengan Google agar aplikasi bisa menampilkan playlist di akunmu. Kuota gratis via YouTube Data API. **Tidak perlu YouTube Premium**, baik di akunmu maupun akun developer.

Audio di kedua mode ini di-stream via yt-dlp (jalur yang sama dengan lagu Spotify dan Apple Music).

> **Catatan UI:** kotak paste URL dan alur login bersifat saling eksklusif di panel pengaturan. Jika `VITE_YOUTUBE_CLIENT_ID` diset di `.env`, hanya alur login yang ditampilkan. Jika tidak diset, hanya kotak paste URL yang tampil. Pilih salah satu sesuai kebutuhanmu.

## 1. URL Playlist Publik — Tanpa Setup

Buka Gavin Music, klik ikon pengaturan, pilih **youtube** dari dropdown musik, dan tempel URL playlist ke kolom yang tersedia. Klik `load playlist`. Selesai.

Format yang didukung:
- `https://www.youtube.com/playlist?list=PL...`
- `https://music.youtube.com/playlist?list=PL...`
- `https://youtu.be/<videoId>?list=PL...`
- ID playlist langsung (contoh: `PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf`)

Playlist harus bersifat publik atau unlisted — playlist yang benar-benar privat tidak bisa dimuat dengan cara ini. Gunakan alur OAuth di bawah untuk playlist privat.

## 2. Alur Login (Telusuri Playlist Sendiri)

Ini membutuhkan setup satu kali untuk membuat OAuth client Google. **Gratis** — YouTube Data API v3 punya kuota 10.000 unit/hari di tier gratis, jauh lebih dari yang dibutuhkan aplikasi ini. Tidak ada syarat langganan, tidak perlu billing.

### Buat OAuth Client

1. Buka [Google Cloud Console](https://console.cloud.google.com/).
2. Buat proyek baru (atau pilih yang sudah ada).
3. Di **APIs & Services > Library**, cari **YouTube Data API v3** dan aktifkan.
4. Di **APIs & Services > OAuth consent screen**:
   - User type: **External**
   - Isi nama aplikasi, email support, dan email kontak developer yang diminta
   - Scopes: tambahkan `https://www.googleapis.com/auth/youtube.readonly`
   - **Test users: tambahkan akun Google yang akan kamu gunakan untuk login.** Aplikasi dengan status "Testing" hanya mengizinkan test user yang terdaftar — login dari akun lain akan ditolak dengan `Error 403: access_denied`. Ini adalah kendala setup yang paling umum.
5. Di **APIs & Services > Credentials**, klik **Create Credentials > OAuth client ID**:
   - Application type: **Desktop app**
   - Nama: bebas (contoh: "Gavin Music")
6. Salin **Client ID** dan **Client secret** dari dialog yang muncul.

> **Tentang client secret:** Google menerbitkannya bahkan untuk klien Desktop app. Sebenarnya tidak bersifat rahasia — [panduan native-app](https://developers.google.com/identity/protocols/oauth2/native-app) Google sendiri menjelaskan bahwa secret ini dibundel di dalam aplikasi yang terinstal dan PKCE-lah yang melindungi alurnya. Aman untuk dimasukkan ke `.env` lokal kamu.

### Tambahkan Kredensial ke `.env`

Buat atau edit `.env` di root proyek:

```
VITE_YOUTUBE_CLIENT_ID=your-client-id.apps.googleusercontent.com
VITE_YOUTUBE_CLIENT_SECRET=your-client-secret
```

Restart `npm run dev` agar Vite membaca env var yang baru.

### Login

Di aplikasi: pengaturan → pilih **youtube** dari dropdown musik → **log in with google**.

Aplikasi akan membuka **browser default sistem** kamu ke halaman persetujuan Google. (Google memblokir OAuth di dalam tampilan embedded Electron, itulah kenapa diarahkan ke browser sistem.)

Karena aplikasi masih berstatus "Testing", Google akan menampilkan halaman peringatan kuning **"Google hasn't verified this app"** bahkan untuk test user. Ini normal — klik **Advanced** di kiri bawah, lalu **Go to gavin-music (unsafe)**. Tulisan "(unsafe)" memang terlihat menakutkan tapi itu hanya teks generik Google untuk aplikasi yang belum diverifikasi; kamu sendiri adalah developernya, jadi ini aplikasimu sendiri.

Setelah menyetujui scope, browser menampilkan halaman konfirmasi dan aplikasi menampilkan daftar playlistmu. Entri "Liked Videos" otomatis disertakan.

> **Playlist yang baru dibuat:** aplikasi mengambil daftar playlistmu sekali saat login. Jika kamu membuat playlist baru di YouTube setelah login, klik tombol **refresh** di panel pengaturan untuk mengambil ulang. Ada jeda propagasi singkat dari sisi Google (biasanya beberapa detik, kadang semenit).

## Cara Kerjanya

- **Jalur paste URL:** proses utama menjalankan `yt-dlp --flat-playlist --dump-single-json <url>` untuk mengekstrak video ID dan judul dari playlist. Tidak ada panggilan jaringan ke YouTube dari renderer.
- **Jalur OAuth:** renderer menyimpan access token Google di `localStorage`, memanggil `playlists.list?mine=true` dan `playlistItems.list` ke YouTube Data API. Token diperbarui otomatis saat kedaluwarsa. Server HTTP loopback di proses utama menangkap redirect di `http://127.0.0.1:<port>` acak (alur "Loopback IP" Google untuk aplikasi yang terinstal).
- **Pemutaran:** di kedua jalur, player sudah mengetahui video ID YouTube untuk setiap lagu, sehingga langsung menjalankan `yt-dlp -g <video URL>` untuk mengambil stream tanpa perlu pencarian. Ini membuat playlist YouTube lebih cepat diputar dibandingkan lagu Spotify/Apple (yang perlu pencarian untuk menemukan video yang cocok).

## Troubleshooting
Akun Google yang kamu coba gunakan tidak ada di daftar **Test users** di OAuth consent screen. Buka [OAuth consent screen](https://console.cloud.google.com/apis/credentials/consent) di Google Cloud Console (pastikan proyek yang benar dipilih), gulir ke **Test users**, klik **+ Add users**, tambahkan emailmu, simpan. Lalu coba login lagi.

Kamu bisa menambahkan hingga 100 test user tanpa harus melalui proses verifikasi aplikasi Google.

### Peringatan kuning "Google hasn't verified this app" saat login
Wajar — aplikasimu berstatus "Testing". Klik **Advanced** di kiri bawah, lalu **Go to cutemusicapp (unsafe)**. Aman untuk dilewati karena ini aplikasimu sendiri; tulisan "unsafe" hanya teks generik.

### Playlist diputar tapi senyap / error `502 Bad Gateway` dari `cutemusicapp-audio://`
Proses utama gagal mengekstrak stream audio dari YouTube. Cek terminal tempat kamu menjalankan `npm run dev` untuk baris log `[cutemusicapp-audio]` — di situ ada error sebenarnya.

Penyebab paling umum: **binary yt-dlp tidak ada atau rusak**. Langkah perbaikan:

1. Cari `bin/yt-dlp` (macOS/Linux) atau `bin\yt-dlp.exe` (Windows) di root proyek. Seharusnya sudah ada setelah `npm install` — `scripts/install-yt-dlp.cjs` mengunduhnya saat postinstall.
2. Jika tidak ada, jalankan ulang install: `npm install` (atau jalankan skripnya langsung: `node scripts/install-yt-dlp.cjs`).
3. Konfirmasi binary berfungsi: `./bin/yt-dlp --version`. Jika muncul pesan Python `ImportError: You are using an unsupported version of Python`, instalasi kamu entah bagaimana menggunakan paket `yt-dlp-exec` lama — hapus `bin/` dan `node_modules/`, lalu `npm install` lagi.

Jika binary tidak bermasalah, **YouTube mengubah sesuatu** dan yt-dlp perlu diperbarui — jalankan ulang `node scripts/install-yt-dlp.cjs` untuk mengambil rilis terbaru.

### Tombol login macet di "waiting for browser..."
Server callback lokal timeout setelah 5 menit. Jika kamu menutup browser tanpa menyetujui, coba lagi dengan klik **log in with google**. Jika terus terjadi, restart aplikasinya.

### Area playlist kosong setelah login
Dua hal yang bisa dicoba:
1. **Gulir di dalam panel pengaturan** — dengan beberapa bagian yang panjang, daftar playlist bisa berada di bawah area yang terlihat. Buka DevTools (Cmd+Shift+I), `console.log` akan menunjukkan apa yang dikembalikan Data API.
2. **Pastikan akun yang benar sedang login.** Jika kamu punya beberapa channel YouTube (misalnya brand account), OAuth akan masuk ke channel default. Playlist bersifat per channel.

### `Token exchange failed (400): invalid_grant`
Kode auth sudah kedaluwarsa (jendela waktu 5 menit). Coba login lagi.

### `Token exchange failed (401): unauthorized_client`
`VITE_YOUTUBE_CLIENT_ID` atau `VITE_YOUTUBE_CLIENT_SECRET` tidak cocok dengan yang ada di Google Cloud Console, atau tipe client bukan **Desktop app**. Periksa keduanya, lalu restart `npm run dev`.

### `YouTube API 403: quotaExceeded`
Kamu sudah mencapai kuota gratis 10.000 unit/hari — sangat tidak mungkin terjadi untuk penggunaan pribadi. Tunggu hingga tengah malam waktu Pasifik atau minta peningkatan kuota di console.