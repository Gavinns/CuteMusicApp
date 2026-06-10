# Panduan Integrasi Apple Music

Panduan ini menjelaskan cara menghubungkan Gavin Music ke akun Apple Music kamu. Audio di-stream via YouTube (menggunakan yt-dlp), jadi **langganan Apple Music tidak diperlukan untuk pemutaran** — akunmu hanya digunakan untuk menelusuri playlist library.

## 1. Buat MusicKit Key

1. Buka [Apple Developer - Keys](https://developer.apple.com/account/resources/authkeys/list)
2. Klik **+** untuk membuat key baru
3. Beri nama bebas (contoh: "Gavin Music")
4. Centang **MusicKit**
5. Klik **Configure**, pilih app ID kamu (atau buat baru)
6. Klik **Continue** → **Register**
7. **Unduh file .p8** — kamu hanya bisa mengunduhnya sekali
8. Catat **Key ID** kamu (ditampilkan di halaman key)

## 2. Dapatkan Team ID

1. Buka [Apple Developer - Membership](https://developer.apple.com/account#MembershipDetailsCard)
2. Salin **Team ID** kamu

## 3. Tambahkan Kredensial

1. Taruh file `.p8` di root proyek
2. Tambahkan ke file `.env` kamu:
```
   APPLE_TEAM_ID=team_id_kamu
   APPLE_KEY_ID=key_id_kamu
```

## 4. Jalankan Aplikasinya

```bash
npm install
npm run dev
```

1. Klik ikon pengaturan di player
2. Ganti ke **apple** di toggle musik
3. Klik **log in** — otorisasi Apple Music akan muncul
4. Playlist library kamu akan dimuat — klik salah satu untuk memutar

## Cara Kerjanya

Gavin Music menggunakan MusicKit JS untuk autentikasi dengan Apple Music dan mengambil playlist library serta metadata lagu. Audio kemudian di-stream dari YouTube via yt-dlp, yang secara otomatis mencari lagu yang cocok.

## Persyaratan

- Akun Apple Developer ($99/tahun) untuk MusicKit key
- Langganan Apple Music **tidak** diperlukan untuk pemutaran

## Troubleshooting

### `No Apple Music developer token`

Pastikan `.env` kamu sudah memiliki `APPLE_TEAM_ID` dan `APPLE_KEY_ID`, dan file `.p8` berada di root proyek.

### `MusicKit JS timed out`

Skrip MusicKit gagal dimuat. Periksa koneksi internet kamu dan coba lagi.

### Popup login tidak muncul

Pastikan akun Apple Developer kamu sudah mengaktifkan MusicKit untuk key tersebut.