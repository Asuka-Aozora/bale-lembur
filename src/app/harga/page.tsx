import { Check } from "lucide-react";
import type { Metadata } from "next";
import { BuyingSteps } from "@/components/sections/buying-steps";
import { FinalCta } from "@/components/sections/final-cta";
import { pricing } from "@/config/pricing";
import { siteConfig } from "@/config/site";
import { formatRupiah } from "@/lib/format";

export const metadata: Metadata = {
  title: "Harga Jual & Promo",
  description: `Informasi daftar harga unit rumah dan skema promo terbaru perumahan ${siteConfig.name} Padaasih Cisarua.`,
};

export default function HargaPage() {
  return (
    <main className="w-full">
      {/* Header */}
      <section className="bg-hutan text-white py-16 text-center relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <span className="font-serif text-sm uppercase tracking-widest text-emas-soft font-semibold">
            Penawaran Eksklusif
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mt-2">
            Harga & Skema Promo
          </h1>
        </div>
        <div className="absolute inset-0 bg-hutan-ink/30 z-0" />
      </section>

      {/* Pricing Cards */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-hutan">
              Harga Tahap Awal Perdana
            </h2>
            <p className="text-arang/75 text-sm md:text-base mt-2">
              Dapatkan potongan harga khusus pemesanan fase perdana sebelum
              harga normal berlaku.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Tipe 45 */}
            <div className="border border-line rounded-2xl p-6 md:p-8 flex flex-col gap-6 bg-embun/20">
              <div>
                <span className="text-xs uppercase tracking-wider text-emas font-bold font-serif">
                  Awal yang Hangat
                </span>
                <h3 className="font-serif text-2xl font-bold text-hutan mt-1">
                  Tipe 45/75 (1 Lantai)
                </h3>
              </div>

              <div className="flex flex-col border-b border-line pb-6">
                <span className="text-sm text-arang/50 line-through">
                  {formatRupiah(pricing["45"].strikethrough)}
                </span>
                <span className="text-2xl md:text-3xl font-bold text-emas font-serif">
                  {formatRupiah(pricing["45"].promo)}
                </span>
                <span className="text-xs text-arang/60 mt-1 font-semibold">
                  *Harga net khusus cash keras / cash bertahap
                </span>
              </div>

              <ul className="flex flex-col gap-3 text-sm text-arang/80 flex-1">
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-hutan shrink-0" />
                  <span>Luas Tanah 75 m² / Bangunan 45 m²</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-hutan shrink-0" />
                  <span>2 Kamar Tidur / 1 Kamar Mandi</span>
                </li>
                <li className="flex items-center gap-2 font-semibold text-hutan">
                  <Check className="size-4 text-hutan shrink-0" />
                  <span>GRATIS Kitchen Set Cantik</span>
                </li>
              </ul>
            </div>

            {/* Tipe 60 */}
            <div className="border border-line rounded-2xl p-6 md:p-8 flex flex-col gap-6 bg-embun/20">
              <div>
                <span className="text-xs uppercase tracking-wider text-emas font-bold font-serif">
                  Ruang yang Tumbuh
                </span>
                <h3 className="font-serif text-2xl font-bold text-hutan mt-1">
                  Tipe 60/95 (2 Lantai + Rooftop)
                </h3>
              </div>

              <div className="flex flex-col border-b border-line pb-6">
                <span className="text-sm text-arang/50 line-through">
                  {formatRupiah(pricing["60"].strikethrough)}
                </span>
                <span className="text-2xl md:text-3xl font-bold text-emas font-serif">
                  {formatRupiah(pricing["60"].promo)}
                </span>
                <span className="text-xs text-arang/60 mt-1 font-semibold">
                  *Harga net khusus cash keras / cash bertahap
                </span>
              </div>

              <ul className="flex flex-col gap-3 text-sm text-arang/80 flex-1">
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-hutan shrink-0" />
                  <span>Luas Tanah 95 m² / Bangunan 60 m²</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-hutan shrink-0" />
                  <span>2 Kamar Tidur / 2 Kamar Mandi + Rooftop</span>
                </li>
                <li className="flex items-center gap-2 font-semibold text-hutan">
                  <Check className="size-4 text-hutan shrink-0" />
                  <span>GRATIS Kitchen Set Cantik</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8-step buy process */}
      <BuyingSteps />

      {/* Final CTA */}
      <FinalCta />
    </main>
  );
}
