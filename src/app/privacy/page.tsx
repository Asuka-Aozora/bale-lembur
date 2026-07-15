import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description: `Halaman kebijakan perlindungan data pribadi dan privasi pengunjung website ${siteConfig.name}.`,
};

export default function PrivacyPage() {
  return (
    <main className="w-full bg-white">
      {/* Header */}
      <section className="bg-hutan text-white py-16 text-center relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <h1 className="font-serif text-3xl md:text-5xl font-bold">
            Kebijakan Privasi
          </h1>
        </div>
        <div className="absolute inset-0 bg-hutan-ink/30 z-0" />
      </section>

      {/* Content */}
      <section className="py-16 md:py-24 max-w-3xl mx-auto px-6 text-left leading-relaxed">
        <div className="space-y-6 text-sm md:text-base text-arang/80">
          <p>
            Di <strong>{siteConfig.name}</strong>, kami menghargai privasi data
            pribadi Anda. Halaman ini menjelaskan bagaimana kami mengumpulkan,
            menggunakan, dan melindungi informasi pribadi yang Anda berikan
            melalui formulir di website kami.
          </p>

          <h2 className="font-serif text-xl font-bold text-hutan pt-4">
            1. Pengumpulan Informasi
          </h2>
          <p>
            Kami mengumpulkan data pribadi yang Anda kirimkan secara sukarela
            melalui formulir di website kami, meliputi: nama lengkap, nomor
            WhatsApp/telepon, tipe unit rumah yang diminati, serta rencana
            kepemilikan Anda.
          </p>

          <h2 className="font-serif text-xl font-bold text-hutan pt-4">
            2. Penggunaan Informasi
          </h2>
          <p>Data yang dikumpulkan digunakan semata-mata untuk:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Menghubungi Anda kembali guna memberikan informasi brosur,
              pricelist detail, dan promosi perumahan kami.
            </li>
            <li>
              Menjadwalkan agenda survei lokasi fisik bersama tim marketing
              expert kami.
            </li>
            <li>
              Mengoptimalkan iklan kampanye pemasaran digital kami (seperti
              Facebook & Instagram Ads).
            </li>
          </ul>

          <h2 className="font-serif text-xl font-bold text-hutan pt-4">
            3. Perlindungan & Kerahasiaan Data
          </h2>
          <p>
            Kami berkomitmen menjaga keamanan informasi pribadi Anda. Kami tidak
            akan pernah menjual, menyewakan, membagikan, atau memperjualbelikan
            data pribadi Anda kepada pihak ketiga mana pun di luar entitas
            developer kami tanpa izin tertulis dari Anda.
          </p>

          <h2 className="font-serif text-xl font-bold text-hutan pt-4">
            4. Persetujuan
          </h2>
          <p>
            Dengan mengisi formulir minat dan mengirimkan data Anda di website
            ini, Anda menyatakan setuju atas kebijakan privasi ini dan bersedia
            dihubungi oleh perwakilan sales kami via WhatsApp atau panggilan
            telepon.
          </p>
        </div>
      </section>
    </main>
  );
}
