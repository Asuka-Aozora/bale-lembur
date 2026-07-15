import type { Metadata } from "next";
import Image from "next/image";
import { FinalCta } from "@/components/sections/final-cta";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Progress Pembangunan",
  description: `Melihat galeri foto dan update progress fisik pembangunan unit cluster di ${siteConfig.name} Padaasih.`,
};

export default function ProgressPage() {
  const updates = [
    {
      title: "Pembangunan Unit Kavling Perdana",
      date: "Juni 2026",
      desc: "Struktur beton bertulang dan dinding bata merah mulai berdiri untuk unit kavling awal.",
      img: "/images/progress-build.jpg",
    },
    {
      title: "Pemandangan Rooftop Unit",
      date: "Mei 2026",
      desc: "Uji coba panorama pegunungan dari area atap rooftop unit tipe 60.",
      img: "/images/progress-view.jpg",
    },
  ];

  return (
    <main className="w-full">
      {/* Header */}
      <section className="bg-hutan text-white py-16 text-center relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <span className="font-serif text-sm uppercase tracking-widest text-emas-soft font-semibold">
            Update Lapangan
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mt-2">
            Progress Pembangunan
          </h1>
        </div>
        <div className="absolute inset-0 bg-hutan-ink/30 z-0" />
      </section>

      {/* Progress updates list */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 max-w-4xl flex flex-col gap-16">
          {updates.map((update, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-line pb-12 last:border-b-0 last:pb-0"
            >
              {/* Image */}
              <div className="md:col-span-6 relative aspect-video rounded-2xl overflow-hidden border border-line">
                <Image
                  src={update.img}
                  alt={update.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Text */}
              <div className="md:col-span-6 flex flex-col gap-3 text-left">
                <span className="text-xs font-semibold text-emas uppercase font-serif tracking-wider">
                  {update.date}
                </span>
                <h2 className="font-serif text-2xl font-bold text-hutan">
                  {update.title}
                </h2>
                <p className="text-sm md:text-base text-arang/80 leading-relaxed">
                  {update.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <FinalCta />
    </main>
  );
}
