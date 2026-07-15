import { LeadForm } from "@/components/lead/lead-form";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { waLink, waMessage } from "@/config/wa";

export function FinalCta() {
  const waContactLink = waLink(siteConfig.waNumber, waMessage("global"));

  return (
    <section className="py-16 md:py-24 bg-hutan text-embun border-t border-line">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Info - Left */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            <div>
              <span className="font-serif text-sm uppercase tracking-widest text-emas-soft font-semibold">
                Langkah Terakhir
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mt-2 leading-tight">
                Mulai Kepulangan Anda Hari Ini
              </h2>
              <p className="text-embun/80 text-sm md:text-base mt-4 leading-relaxed">
                Isi form atau klik tombol WhatsApp untuk berkomunikasi langsung
                dengan sales marketing kami mengenai brosur, harga, skema
                syariah, atau survei lokasi.
              </p>
            </div>

            <div className="flex flex-col gap-2 pt-2 border-t border-embun/15 text-sm text-embun/70">
              <p>✓ Murni Tanpa Riba (Direct Developer)</p>
              <p>✓ Tanpa Denda & Sita</p>
              <p>✓ PPJB Notaris</p>
            </div>

            <div className="mt-2">
              <Button
                asChild
                variant="emas"
                size="lg"
                className="w-full sm:w-auto font-semibold"
              >
                <a
                  href={waContactLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Hubungi via WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* Lead Form - Right */}
          <div className="lg:col-span-7 bg-white text-arang p-6 md:p-8 rounded-2xl border border-line shadow-md">
            <h3 className="font-serif text-xl font-bold text-hutan mb-2">
              Formulir Minat & Brosur
            </h3>
            <p className="text-xs text-arang/60 mb-6">
              Silakan isi formulir di bawah ini. Tim kami akan menghubungi Anda
              sesegera mungkin di WhatsApp.
            </p>
            <LeadForm context="final" />
          </div>
        </div>
      </div>
    </section>
  );
}
