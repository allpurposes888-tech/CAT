# CAT SKD Privat — Simulasi CPNS 110 Soal

Aplikasi web & PWA (siap diinstal ke *Home Screen* iPhone via Safari) untuk latihan SKD CPNS mengacu **KepmenPANRB No. 674/2026** dan **No. 321/2024**:

- **Simulasi CAT 110 Soal (100 Menit)**: TWK 30 (PG 65), TIU 35 (PG 80, termasuk diagram figural SVG), TKP 45 (PG 166, bobot opsi 1–5).
- **Mode Drilling Subtes & Materi**: Pilih TWK, TIU, atau TKP beserta topik spesifik dan jumlah soal.
- **Kunci Jawaban Terlindungi**: Kunci dan trik cepat tutor (*Alfaiz, Sang Tutor, Viracun, BKN Resmi*) tidak bocor sebelum sesi selesai.
- **Penyimpanan Lokal & Backup JSON**: Riwayat skor dan progres ujian tersimpan di browser perangkat (aman saat layar iPhone terkunci) serta mendukung Ekspor/Impor `.json`.

---

## Cara Publish Gratis Versi 2 (GitHub + Vercel, Tanpa Kartu Kredit)

### Langkah 1 — Upload Proyek ke GitHub
1. Unduh/ekspor seluruh folder proyek ini dari AI Studio (atau clone jika sudah terhubung Git).
2. Buat repository baru di [github.com/new](https://github.com/new) (boleh **Private** ataupun **Public**).
3. Push kode ke GitHub dari terminal di folder proyek:
   ```bash
   git init
   git add .
   git commit -m "Initial commit CAT SKD Privat"
   git branch -M main
   git remote add origin https://github.com/USERNAME_KAMU/NAMA_REPO.git
   git push -u origin main
   ```

### Langkah 2 — Deploy Gratis di Vercel
1. Buka [vercel.com](https://vercel.com) dan masuk menggunakan akun GitHub (**Continue with GitHub**).
2. Klik **Add New... → Project**, lalu pilih repository GitHub tadi dan klik **Import**.
3. Pengaturan *Vite* sudah otomatis terbaca melalui `vercel.json` (tidak perlu ubah apa pun).
4. *(Opsional — hanya jika ingin mode **Paket Baru AI Tutor** aktif)*:
   - Buka menu **Environment Variables** sebelum klik Deploy (atau di *Settings → Environment Variables* setelah deploy).
   - Tambahkan Name: `GEMINI_API_KEY`, Value: API key dari [aistudio.google.com/apikey](https://aistudio.google.com/apikey).
   - *(Jika dilewati, **Paket Instan 110 Soal** dan seluruh mode **Drilling** tetap berjalan 100% normal.)*
5. Klik **Deploy** dan tunggu ±1 menit hingga link `https://nama-app.vercel.app` aktif.

### Langkah 3 — Pasang di iPhone (Safari PWA)
1. Buka link Vercel tersebut di **Safari iPhone**.
2. Tap ikon **Share** (kotak dengan panah ke atas) di bagian bawah Safari.
3. Pilih **Add to Home Screen** (*Tambah ke Layar Utama*).
4. Aplikasi siap dipakai layar penuh seperti aplikasi iOS asli.
