import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { pricing } from "@/config/pricing";
import { siteConfig } from "@/config/site";
import { waLink, waMessage } from "@/config/wa";
import { formatJuta } from "@/lib/format";

export function HeroSection() {
  const waContactLink = waLink(siteConfig.waNumber, waMessage("hero"));
  const surveyLink = waLink(siteConfig.waNumber, waMessage("lokasi"));

  // Lowest promo price drives the "HARGA MULAI" figure (data-driven).
  const startingPrice = Math.min(...Object.values(pricing).map((p) => p.promo));

  return (
    <section className="w-full bg-cream">
      <div className="container mx-auto px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left: copy */}
          <div className="flex flex-col gap-6 order-2 lg:order-1">
            <p className="text-xs md:text-sm uppercase tracking-[0.22em] text-emas font-semibold">
              {siteConfig.place}, Cisarua &middot; Bandung Barat
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-arang leading-[1.1]">
              Rumah yang
              <br />
              Menenangkan Hati
            </h1>

            <p className="text-arang/70 text-base md:text-lg max-w-md leading-relaxed">
              Hunian modern bernuansa alam di Bandung Barat &mdash; udara sejuk,
              lingkungan asri, legalitas aman.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mt-1">
              <Button asChild variant="whatsapp">
                <a
                  href={waContactLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat WhatsApp
                  <ArrowRight className="size-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-emas text-kopi hover:bg-emas/10 hover:text-kopi"
              >
                <a href={surveyLink} target="_blank" rel="noopener noreferrer">
                  Jadwalkan Survey
                  <ArrowRight className="size-4" />
                </a>
              </Button>
            </div>

            {/* Harga Mulai */}
            <div className="mt-2">
              <p className="text-[0.7rem] uppercase tracking-[0.18em] text-arang/50 font-semibold">
                Harga Mulai
              </p>
              <p className="font-serif text-3xl md:text-4xl font-bold text-emas">
                {formatJuta(startingPrice)}
              </p>
            </div>
          </div>

          {/* Right: photo */}
          <div className="order-1 lg:order-2">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-line shadow-lg">
              <Image
                src="/images/hero-aerial.jpg"
                alt="Rumah tipe modern Bale Lembur Padaasih Bandung Barat"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {/* Carousel dots (static) */}
            {/* ponytail: static dots — add swipe carousel when owner wants a functional hero gallery */}
            <div className="flex justify-center gap-2 mt-4">
              <span className="size-2 rounded-full bg-hutan" />
              <span className="size-2 rounded-full bg-hutan/25" />
              <span className="size-2 rounded-full bg-hutan/25" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
