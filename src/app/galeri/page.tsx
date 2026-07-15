import type { Metadata } from "next";
import { GalleryShowcase } from "@/components/gallery/gallery-showcase";
import { FinalCta } from "@/components/sections/final-cta";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Galeri Foto",
  description: `Lihat dokumentasi visual, rendering unit fasad, interior, dan foto lahan riil kluster ${siteConfig.name} Padaasih.`,
};

export default function GaleriPage() {
  return (
    <main className="w-full">
      {/* Header */}
      <section className="bg-hutan text-white py-16 text-center relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <span className="font-serif text-sm uppercase tracking-widest text-emas-soft font-semibold">
            Portofolio Visual
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mt-2">
            Galeri Proyek
          </h1>
        </div>
        <div className="absolute inset-0 bg-hutan-ink/30 z-0" />
      </section>

      {/* Showcase */}
      <GalleryShowcase />

      {/* Final CTA */}
      <FinalCta />
    </main>
  );
}
