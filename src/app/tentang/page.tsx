import type { Metadata } from "next";
import Image from "next/image";
import { FinalCta } from "@/components/sections/final-cta";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: `Mengenal lebih dalam perumahan ${siteConfig.name} Padaasih Cisarua Bandung Barat dan filosofi tempat pulang yang sejuk.`,
};

export default function TentangPage() {
  return (
    <main className="w-full">
      {/* Header */}
      <section className="bg-hutan text-white py-16 text-center relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <span className="font-serif text-sm uppercase tracking-widest text-emas-soft font-semibold">
            Filosofi Kami
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mt-2">
            Tentang Bale Lembur
          </h1>
        </div>
        <div className="absolute inset-0 bg-hutan-ink/30 z-0" />
      </section>

      {/* Content */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 max-w-4xl flex flex-col gap-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-video sm:aspect-square rounded-2xl overflow-hidden border border-line">
              <Image
                src="/images/kopi-interior.jpg"
                alt="Kedai Kopi Komunal"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="font-serif text-2xl font-bold text-hutan">
                Arti Nama & Nilai Kami
              </h2>
              <div className="text-sm md:text-base text-arang/80 space-y-3 leading-relaxed">
                <p>
                  <strong>Bale Lembur</strong> didirikan dengan niat tulus
                  menyajikan ruang berteduh yang menentramkan. Kami memadukan
                  nilai kesahajaan Sunda (&ldquo;Lembur&rdquo; sebagai kampung
                  halaman) dengan konsep &ldquo;Bale&rdquo; sebagai balai
                  pertemuan hangat.
                </p>
                <p>
                  Kami meyakini bahwa rumah bukan sekadar bangunan fisik. Rumah
                  adalah awal ketenangan hidup, dimulai dari kepemilikan yang
                  berkah tanpa riba, denda, maupun sita.
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-line pt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="flex flex-col gap-4 order-2 md:order-1">
              <h2 className="font-serif text-2xl font-bold text-hutan">
                Bale Lembur Kopi
              </h2>
              <div className="text-sm md:text-base text-arang/80 space-y-3 leading-relaxed">
                <p>
                  Menjadi ciri khas unik kawasan kami, sebuah kedai kopi komunal
                  dibangun di tengah kluster. Dikelola sebagai wadah interaksi
                  antartetangga.
                </p>
                <p>
                  Di sini, Anda dapat bersantai menikmati secangkir kopi hangat
                  di tengah dinginnya udara Padaasih, sembari merajut tali
                  silaturahmi yang akrab dan guyub bersama warga lainnya.
                </p>
              </div>
            </div>
            <div className="relative aspect-video sm:aspect-square rounded-2xl overflow-hidden border border-line order-1 md:order-2">
              <Image
                src="/images/land-view.jpg"
                alt="Pemandangan Lahan Hijau"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <FinalCta />
    </main>
  );
}
