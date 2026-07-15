import Link from "next/link";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import { AboutBrief } from "@/components/sections/about-brief";
import { BuyingSteps } from "@/components/sections/buying-steps";
import { FacilitiesGrid } from "@/components/sections/facilities-grid";
import { FinalCta } from "@/components/sections/final-cta";
import { HeroSection } from "@/components/sections/hero";
import { LocationPreview } from "@/components/sections/location-preview";
import { SellingPoints } from "@/components/sections/selling-points";
import { Testimonials } from "@/components/sections/testimonials";
import { TrustBar } from "@/components/sections/trust-bar";
import { UnitCards } from "@/components/sections/unit-cards";
import { Button } from "@/components/ui/button";
import { faq } from "@/config/faq";

export default function HomePage() {
  // Extract flat list of top 6 questions for homepage
  const homepageFaqs = faq.flatMap((cat) => cat.items).slice(0, 6);

  return (
    <main className="w-full">
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Trust Bar */}
      <TrustBar />

      {/* 3. Selling Points */}
      <SellingPoints />

      {/* 4. Tentang Singkat */}
      <AboutBrief />

      {/* 5. Tipe Rumah */}
      <UnitCards />

      {/* 6. Keunggulan / Fasilitas */}
      <FacilitiesGrid />

      {/* 7. Lokasi Preview */}
      <LocationPreview />

      {/* 8. Progress + Skema */}
      <BuyingSteps />

      {/* 9. Testimoni */}
      <Testimonials />

      {/* 10. FAQ (Top 6) */}
      <section className="py-16 md:py-24 bg-embun/50 border-b border-line text-center">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-serif text-sm uppercase tracking-widest text-emas font-semibold">
              Pertanyaan Umum
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-hutan mt-2">
              Sering Ditanyakan
            </h2>
          </div>

          <FaqAccordion items={homepageFaqs} />

          <div className="mt-10">
            <Button asChild variant="outline">
              <Link href="/faq">Lihat Semua FAQ</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 11. Final CTA */}
      <FinalCta />
    </main>
  );
}
