#  cutemusicapp

Pemutar musik desktop bergaya pixel-art yang dibangun dengan Electron, Vite, dan React.

## Fitur

- UI pixel-art dengan animasi piringan hitam, vinyl berputar, dan jarum
- Animasi ganti piringan saat lagu berganti (warna vinyl red/biru bergantian)
- Progress bar interaktif dengan indikator bintang yang bisa digeser
- Teks judul lagu panjang berjalan otomatis (marquee)
- Pergantian tema red dan biru dengan preferensi yang tersimpan
- Integrasi Spotify — telusuri playlist dan putar lagu via yt-dlp
- Integrasi Apple Music — telusuri playlist library via MusicKit JS
- Playlist YouTube — tempel URL playlist publik mana saja (tanpa login) atau login dengan Google untuk menelusuri playlist sendiri
- Pemutaran MP3 lokal
- Jendela frameless kustom dengan drag dan resize
- Ikon dock/taskbar dinamis yang menyesuaikan tema aktif

## Memulai

```bash
npm install   # juga otomatis mengunduh binary yt-dlp untuk OS kamu ke ./bin
npm run dev
```

Membutuhkan Node.js 18+. Tidak perlu install Python — skrip postinstall mengambil binary yt-dlp standalone yang digunakan untuk streaming.

## Menambahkan File Audio Lokal

Playlist lokal dikendalikan oleh satu file, `playlist.json`, yang berada di sebelah file audiomu. Taruh lagu-lagumu ke folder audio, daftarkan di JSON, dan player akan langsung membacanya.

### Lokasi folder audio

- **Menjalankan dari source (dev):** `audio/` di root proyek.
- **Aplikasi terinstal (macOS):** `~/Library/Application Support/Gavin Music/audio/`
- **Aplikasi terinstal (Windows):** `%APPDATA%\Gavin Music\audio\`
- **Aplikasi terinstal (Linux):** `~/.config/Gavin Music/audio/`

Saat pertama kali diluncurkan, aplikasi yang terinstal akan mengisi folder ini dengan file bawaan. Setelah itu terserah kamu — aplikasi tidak akan menimpanya.

### Membuat playlist

1. Taruh file `.mp3` ke folder audio.
2. Buka `playlist.json` di folder yang sama dan tambahkan satu entri per lagu:

```json
   [
     { "file": "my-song.mp3", "title": "My Song", "artist": "Some Artist", "album": "Album Name", "art": "https://example.com/cover.jpg" },
     { "file": "another.mp3", "title": "Another Song", "artist": "Someone Else" }
   ]
```

   - `file` dan `title` wajib diisi.
   - `artist`, `album`, dan `art` opsional. `art` adalah URL ke gambar cover.
   - Nilai `file` harus sama persis dengan nama file mp3 (termasuk spasi dan huruf besar/kecil).

3. Di aplikasi, klik ikon pengaturan — tab lokal dipilih secara default. Muat ulang aplikasi untuk membaca perubahan baru — `playlist.json` dibaca saat aplikasi diluncurkan.

### Format yang didukung

`.mp3`, `.m4a`, `.aac`, `.flac`, `.wav`, `.ogg`, `.opus`.

## Setup Spotify

Stream lagu apa saja dari playlist Spotify kamu. Audio diambil dari YouTube via yt-dlp.

> **Catatan:** Per Februari 2026, Spotify mengharuskan akun developer yang membuat aplikasi memiliki langganan Premium aktif ([pengumuman](https://developer.spotify.com/blog/2026-02-06-update-on-developer-access-and-platform-security)). Tanpa itu, Spotify API akan mengembalikan 403 untuk semua pengguna.

1. Buat aplikasi Spotify di [developer.spotify.com/dashboard](https://developer.spotify.com/dashboard)
2. Tambahkan `http://127.0.0.1:5173/callback` sebagai redirect URI
3. Salin `.env.example` ke `.env` dan tambahkan Client ID kamu
4. Tambahkan dirimu di Settings > User Management
5. Klik ikon pengaturan di player > log in

Lihat [SPOTIFY_SETUP.md](SPOTIFY_SETUP.md) untuk instruksi lengkap dan troubleshooting.

## Setup Apple Music

Telusuri playlist library Apple Music kamu. Membutuhkan akun Apple Developer. **Langganan Apple Music tidak diperlukan untuk pemutaran.**

1. Buat MusicKit key di [developer.apple.com/account/resources/authkeys](https://developer.apple.com/account/resources/authkeys/list)
2. Unduh file `.p8` dan taruh di root proyek
3. Tambahkan `APPLE_TEAM_ID` dan `APPLE_KEY_ID` ke `.env` kamu
4. Klik ikon pengaturan > ganti ke apple > log in

Lihat [APPLE_MUSIC_SETUP.md](APPLE_MUSIC_SETUP.md) untuk instruksi lengkap dan troubleshooting.

## Setup YouTube

Ada dua cara — pilih sesuai kebutuhan dengan mengatur (atau tidak) `.env` kamu. **Tidak perlu YouTube Premium / langganan apapun** di kedua cara ini.

**Tempel URL playlist publik mana saja** (tanpa setup):

1. Klik ikon pengaturan di player > ganti ke youtube
2. Tempel URL playlist YouTube/YouTube Music ke kolom yang tersedia
3. Klik `load playlist`

**Telusuri playlist sendiri** (membutuhkan setup Google OAuth):

1. Buat proyek Google Cloud di [console.cloud.google.com](https://console.cloud.google.com/), aktifkan **YouTube Data API v3**
2. Konfigurasi OAuth consent screen (External, tambahkan dirimu sebagai test user, scope `youtube.readonly`)
3. Buat kredensial OAuth bertipe **Desktop app**
4. Tambahkan `VITE_YOUTUBE_CLIENT_ID` dan `VITE_YOUTUBE_CLIENT_SECRET` ke `.env` kamu
5. Klik ikon pengaturan > ganti ke youtube > log in with google

Opsi login hanya muncul jika `VITE_YOUTUBE_CLIENT_ID` sudah diset; jika tidak, kotak paste URL yang akan tampil.

Lihat [YOUTUBE_SETUP.md](YOUTUBE_SETUP.md) untuk instruksi lengkap dan troubleshooting.

## Build

```bash
npm run package
```

### Install sebagai Aplikasi Desktop

**macOS:**
```bash
cp -r "out/mac-arm64/cutemusicapp.app" /Applications/
```

**Windows:** Jalankan installer dari `out/cutemusicapp Setup.exe`. Jika `npm run package` gagal di langkah NSIS dengan pesan "Cannot create symbolic link," aktifkan **Developer Mode** di Settings → System → For developers, lalu jalankan ulang. Aplikasi yang sudah diekstrak di `out/win-unpacked/cutemusicapp.exe` sudah bisa langsung dijalankan — tanpa installer.

**Linux:** Jalankan AppImage dari `out/`.

> Catatan: Build macOS tidak ditandatangani. Saat pertama kali diluncurkan, kamu mungkin perlu klik kanan > Open, atau buka System Settings > Privacy & Security untuk mengizinkannya.

## Tech Stack

- **Electron** — shell aplikasi desktop (frameless window, IPC, system tray)
- **Vite** — build tool dan dev server
- **React** — framework UI
- **HTML5 Audio** — pemutaran MP3 lokal
- **yt-dlp** — streaming audio YouTube untuk lagu Spotify/Apple/YouTube; juga mengambil konten playlist YouTube publik via `--flat-playlist`
- **Spotify Web API** — pengambilan playlist dan metadata (OAuth PKCE)
- **Apple MusicKit JS** — akses playlist library (JWT auth)
- **YouTube Data API v3** — penelusuran playlist pengguna sendiri via login (Google OAuth PKCE, kuota gratis)
- **CSS** — custom properties untuk theming, responsive scaling berbasis calc
- **Node.js** — proses utama (pembuatan JWT, eksekusi yt-dlp)
- **jsonwebtoken** — pembuatan developer token Apple Music