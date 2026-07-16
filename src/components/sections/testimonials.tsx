import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-embun/30 border-b border-line text-center">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="size-12 rounded-full bg-hutan/10 text-hutan flex items-center justify-center mx-auto mb-6">
          <Quote className="size-6 fill-current text-emas" />
        </div>

        <blockquote className="font-serif text-xl md:text-2xl italic text-hutan leading-relaxed max-w-2xl mx-auto">
          &ldquo;5 keluarga pertama telah memutuskan bergabung dan memilih unit
          mereka sebelum iklan pertama kami ditayangkan.&rdquo;
        </blockquote>

        <cite className="block text-xs uppercase tracking-widest text-emas font-bold font-serif mt-6">
          Kepercayaan Awal Fase Perdana
        </cite>
      </div>
    </section>
  );
}
