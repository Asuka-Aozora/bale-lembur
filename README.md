# Bale Lembur — Microsite Properti

Website tunggal (microsite) mobile-first untuk **Bale Lembur Padaasih** (Cisarua, Bandung Barat). Berbasis Next.js 16 (App Router), Tailwind CSS v4, dan Supabase.

Fokus utama website ini adalah mengumpulkan data calon pembeli (leads) dan mengarahkan mereka ke obrolan WhatsApp sales marketing dengan pesan yang dipersonalisasi.

## Stack Teknologi

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Library UI:** React 19.2, Tailwind CSS v4, Radix, shadcn/ui
- **Validasi & Form:** react-hook-form + zod
- **Database & Logging:** Supabase JS Client & Server-side Service Client
- **Linter & Formatter:** Biome 2.x

## Prasyarat Setup Lokal

1. Salin berkas `.env.example` menjadi `.env.local` dan isi nilainya (hubungi admin untuk kredensial Supabase):
   ```bash
   cp .env.example .env.local
   ```
2. Pastikan file `.env` (berisi `DATABASE_URL` untuk psql/migration) disalin dari template aman (tidak dikomit).

## Skrip Pengembangan

- **Menjalankan dev server:**
  ```bash
  npm run dev
  ```
- **Membangun aplikasi untuk produksi:**
  ```bash
  npm run build
  ```
- **Memeriksa tipe TypeScript:**
  ```bash
  npm run typecheck
  ```
- **Linting & Formatting (Biome):**
  ```bash
  npm run lint
  npm run format
  ```

## Quality Assurance & Testing

Kami memiliki 2 lapis pengujian otomatis di direktori masing-masing:

### 1. Pytest Black-Box API & Page Tests (`qa/`)
Pengujian black-box HTTP untuk memeriksa status respons halaman dan fungsionalitas pengiriman lead API.
- **Setup virtualenv & jalankan:**
  ```bash
  cd qa
  cp .env.test.example .env.test
  # Jalankan seluruh test lokal (termasuk write tests)
  ALLOW_WRITE_TESTS=1 TEST_TARGET=local ./run.sh all
  ```

### 2. Playwright E2E Browser Tests (`e2e/`)
Pengujian browser sesungguhnya untuk memverifikasi alur pengisian form hingga pembukaan popup redirect WhatsApp.
- **Jalankan pengujian:**
  ```bash
  npx playwright test
  ```

## Konfigurasi Konten (Single Source of Truth)

Seluruh data properti yang tampil di website dikelola secara dinamis lewat berkas konfigurasi di bawah `src/config/`:
- `pricing.ts` — Harga unit & harga promo
- `units.ts` — Spesifikasi rinci Tipe 45 & Tipe 60 beserta aset gambarnya
- `facilities.ts` — 6 fasilitas utama cluster
- `location.ts` — Peta, POI terdekat, & estimasi waktu tempuh
- `faq.ts` — 30 tanya jawab dalam 6 kategori utama
- `wa.ts` — Prefilled text dinamis berdasarkan konteks halaman
