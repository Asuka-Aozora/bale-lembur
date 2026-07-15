import type { FaqCategory } from "@/types/content";

export const faq: FaqCategory[] = [
  {
    category: "Harga & Promo",
    items: [
      {
        q: "Berapa harga terkini unit rumah di Bale Lembur?",
        a: "Harga promo mulai dari Rp475 juta untuk Tipe 45/75 dan Rp675 juta untuk Tipe 60/95. Harga sewaktu-waktu dapat berubah.",
        todo: true,
      },
      {
        q: "Apakah harga sudah termasuk kitchen set?",
        a: "Ya, promo saat ini memberikan bonus Kitchen Set gratis untuk semua tipe pembelian.",
      },
      {
        q: "Biaya apa saja yang belum termasuk dalam harga jual?",
        a: "Biaya BPHTB, AJB, dan balik nama sertifikat belum termasuk. Detail lengkapnya akan diinfokan oleh admin sales kami.",
        todo: true,
      },
    ],
  },
  {
    category: "Legalitas",
    items: [
      {
        q: "Bagaimana status legalitas tanah dan bangunan?",
        a: "Legalitas aman dan jelas. Sertifikat berupa SHM (Sertifikat Hak Milik). Pembeli akan menandatangani PPJB di hadapan Notaris, disusul AJB setelah pelunasan.",
      },
      {
        q: "Apakah PBG (Persetujuan Bangunan Gedung) sudah pecah per kavling?",
        a: "Status PBG sedang dalam proses pemecahan per kavling agar proses pembangunan berjalan lancar.",
        todo: true,
      },
    ],
  },
  {
    category: "Skema Tanpa Riba",
    items: [
      {
        q: "Apakah bisa mengajukan KPR lewat bank?",
        a: "Tidak, kami tidak bekerja sama dengan bank. Skema kami murni tanpa bank, tanpa bunga, tanpa denda, dan tanpa riba langsung ke developer.",
      },
      {
        q: "Bagaimana cara kerja pembayaran Cash Bertahap?",
        a: "Pembayaran dilakukan dengan DP 50% di awal saat PPJB di depan Notaris, kemudian sisa pembayaran dicicil langsung ke developer selama masa pembangunan rumah (sekitar 4 bulan).",
        todo: true,
      },
    ],
  },
  {
    category: "Bangunan & Indent",
    items: [
      {
        q: "Apakah rumah berstatus ready stock atau indent?",
        a: "Rumah berstatus indent (mulai dibangun setelah pemesanan dan PPJB ditandatangani).",
      },
      {
        q: "Berapa lama estimasi pembangunan rumah?",
        a: "Proses pembangunan berkisar antara 3 hingga 4 bulan terhitung sejak penandatanganan PPJB.",
      },
      {
        q: "Apakah ada denda keterlambatan pembangunan bagi developer?",
        a: "Ya, ada jaminan kompensasi tertulis jika developer terlambat menyelesaikan pembangunan sesuai jadwal PPJB.",
        todo: true,
      },
    ],
  },
  {
    category: "Lokasi",
    items: [
      {
        q: "Di mana alamat persis perumahan Bale Lembur?",
        a: "Perumahan kami berlokasi di Jl. Curug Panganten, Padaasih, Cisarua, Kabupaten Bandung Barat.",
      },
      {
        q: "Apakah lokasi perumahan bebas banjir?",
        a: "Ya, karena terletak di dataran tinggi Padaasih, kawasan perumahan kami 100% bebas banjir dan memiliki udara sejuk pegunungan.",
      },
    ],
  },
  {
    category: "Proses Pembelian",
    items: [
      {
        q: "Bagaimana langkah awal melakukan pembelian unit?",
        a: "Pilih unit -> Hubungi Sales via WhatsApp -> Booking Fee Rp2.000.000 -> Penandatanganan PPJB Notaris -> Mulai Cicilan/DP -> Pembangunan Unit.",
      },
      {
        q: "Apakah booking fee hangus jika saya membatalkan pembelian?",
        a: "Ketentuan pengembalian booking fee mengikuti kesepakatan di lembar pemesanan awal. Silakan konfirmasi detail ini ke sales kami.",
        todo: true,
      },
    ],
  },
];
