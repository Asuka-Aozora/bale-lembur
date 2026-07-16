import Link from "next/link";
import { Ornament } from "@/components/common/ornament";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import { AboutBrief } from "@/components/sections/about-brief";
import { BuyingSteps } from "@/components/sections/buying-steps";
import { CtaBar } from "@/components/sections/cta-bar";
import { FeatureStrip } from "@/components/sections/feature-strip";
import { FinalCta } from "@/components/sections/final-cta";
import { HeroSection } from "@/components/sections/hero";
import { LocationPreview } from "@/components/sections/location-preview";
import { SellingPoints } from "@/components/sections/selling-points";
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

      {/* 2. Mengapa Bale Lembur (5 cards) */}
      <SellingPoints />

      {/* 3. Lebih dari Sekadar Rumah (green) */}
      <AboutBrief />

      {/* 4. Pilihan Type Rumah */}
      <UnitCards />

      {/* 5. Lokasi Preview */}
      <LocationPreview />

      {/* 6. Progress + Skema Beli */}
      <BuyingSteps />

      {/* 7. FAQ (Top 6) */}
      <section className="py-16 md:py-24 bg-embun border-b border-line text-center">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Ornament className="mb-3" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-hutan">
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

      {/* 8. Feature strip */}
      <FeatureStrip />

      {/* 9. Final CTA (form) */}
      <FinalCta />

      {/* 10. Green CTA bar */}
      <CtaBar />
    </main>
  );
}
