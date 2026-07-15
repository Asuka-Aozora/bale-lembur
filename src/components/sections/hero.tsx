import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { waLink, waMessage } from "@/config/wa";

export function HeroSection() {
  const waContactLink = waLink(siteConfig.waNumber, waMessage("hero"));

  return (
    <section className="relative w-full min-h-[85vh] flex items-center justify-center bg-hutan-ink overflow-hidden py-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-aerial.jpg"
          alt="Bale Lembur Aerial Golden Hour"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40 scale-105"
        />
        {/* Green/Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-hutan-ink via-hutan-ink/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-6 text-center text-embun flex flex-col items-center gap-6 max-w-4xl">
        <p className="font-serif text-sm md:text-base uppercase tracking-[0.25em] text-emas-soft font-semibold">
          {siteConfig.place}
        </p>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight drop-shadow-md">
          {siteConfig.name}
        </h1>

        <p className="text-lg md:text-2xl font-serif text-emas-soft italic max-w-2xl">
          &ldquo;{siteConfig.tagline}&rdquo;
        </p>

        <p className="text-sm md:text-base text-embun/80 max-w-xl leading-relaxed">
          Kawasan hunian syariah eksklusif bernuansa alam sejuk pegunungan di
          Padaasih, Cisarua. Tanpa Bank, Tanpa Bunga, Tanpa Riba. Rumah impian
          yang menentramkan hati.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
          <Button
            asChild
            variant="emas"
            size="lg"
            className="font-semibold text-white"
          >
            <a href={waContactLink} target="_blank" rel="noopener noreferrer">
              Hubungi via WhatsApp
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white/10 hover:text-white"
          >
            <Link href="#tipe">Lihat Tipe Rumah</Link>
          </Button>
        </div>

        {/* Trust Chips */}
        <div className="flex flex-wrap justify-center items-center gap-3 md:gap-6 mt-8 text-xs font-semibold tracking-wider text-embun/60">
          <span className="flex items-center gap-1.5 border border-embun/20 px-3 py-1.5 rounded-full bg-white/5">
            ✓ SKEMA SYARIAH
          </span>
          <span className="flex items-center gap-1.5 border border-embun/20 px-3 py-1.5 rounded-full bg-white/5">
            ✓ SERTIFIKAT SHM
          </span>
          <span className="flex items-center gap-1.5 border border-embun/20 px-3 py-1.5 rounded-full bg-white/5">
            ✓ 5 UNIT TERJUAL
          </span>
          <span className="flex items-center gap-1.5 border border-embun/20 px-3 py-1.5 rounded-full bg-white/5">
            ✓ BOOKING 2 JUTA
          </span>
        </div>
      </div>
    </section>
  );
}
