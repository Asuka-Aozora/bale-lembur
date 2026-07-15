import type { Metadata } from "next";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import { FinalCta } from "@/components/sections/final-cta";
import { faq } from "@/config/faq";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ)",
  description: `Jawaban lengkap seputar pertanyaan harga, legalitas SHM, skema syariah tanpa riba, dan proses pembangunan unit ${siteConfig.name}.`,
};

export default function FaqPage() {
  return (
    <main className="w-full">
      {/* Header */}
      <section className="bg-hutan text-white py-16 text-center relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <span className="font-serif text-sm uppercase tracking-widest text-emas-soft font-semibold">
            Tanya Jawab
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mt-2">
            Frequently Asked Questions
          </h1>
        </div>
        <div className="absolute inset-0 bg-hutan-ink/30 z-0" />
      </section>

      {/* Main Categories FAQ */}
      <section className="py-16 md:py-24 bg-white text-left">
        <div className="container mx-auto px-6 max-w-4xl flex flex-col gap-16">
          {faq.map((cat, idx) => (
            <div
              key={idx}
              className="flex flex-col gap-6 border-b border-line pb-12 last:border-b-0 last:pb-0"
            >
              <h2 className="font-serif text-2xl font-bold text-hutan border-l-4 border-emas pl-3">
                {cat.category}
              </h2>
              <FaqAccordion items={cat.items} />
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <FinalCta />
    </main>
  );
}
