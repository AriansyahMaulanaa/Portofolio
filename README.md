# Portofolio Ariansyah Maulana

Portofolio statis berbasis React, TypeScript, Tailwind CSS, dan Vite. Deployment GitHub Pages disiapkan melalui GitHub Actions dan domain `arianstars.web.id`.

## Menjalankan lokal

```sh
npm ci
npm run dev
```

Periksa build produksi dengan `npm run build`; hasilnya ada di direktori `dist/`.

## Konten yang mudah diperbarui

- Tautan CV, email, GitHub, LinkedIn, serta tautan demo/repository proyek: `src/data/portfolio.ts`.
- Simpan CV di `public/cv/arian-maulana-cv.pdf`, lalu isi nilai `cv` dengan `/cv/arian-maulana-cv.pdf`. Tombol unduh baru aktif saat URL diisi.
- Screenshot Arian System yang digunakan berasal dari `ArianHR/docs/screenshots/` dan `ArianHR/docs/flutter-offline-first/screenshots/`; salin screenshot terbaru ke `public/images/arian-system/` bila perlu.
- Kartu website travel dan portofolio masih menampilkan penanda screenshot, bukan mockup produk. Ganti penanda di `src/App.tsx` hanya setelah screenshot asli tersedia.
- Periksa kembali alamat email dan profil LinkedIn yang diwarisi dari website sebelumnya sebelum dipublikasikan. Kosongkan nilai yang belum valid agar tautannya tidak ditampilkan.
- GSAP tidak ditemukan pada implementasi portofolio yang diperiksa. Teknologi yang ditampilkan mengikuti kode saat ini: React, TypeScript, Tailwind CSS, dan Vite.

## GitHub Pages dan domain

1. Push ke branch `main`; workflow `.github/workflows/deploy.yml` akan membangun dan menerbitkan folder `dist/`.
2. Di pengaturan repository, buka **Settings → Pages** dan pilih sumber **GitHub Actions**.
3. Atur DNS domain apex `arianstars.web.id` pada penyedia domain ke alamat A GitHub Pages: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, dan `185.199.111.153`.
4. `public/CNAME` menambahkan `arianstars.web.id` ke artefak build. Setelah DNS terpropagasi, tetapkan domain yang sama di **Settings → Pages** dan aktifkan HTTPS jika tersedia.

Tidak ada backend Arian System yang dijalankan atau di-host oleh portofolio statis ini.
