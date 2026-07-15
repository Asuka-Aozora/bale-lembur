import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { LeadForm } from "@/components/lead/lead-form";
import { location } from "@/config/location";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Hubungi Kami / Kontak",
  description: `Hubungi tim marketing expert ${siteConfig.name} Padaasih untuk konsultasi syariah, pricelist unit, atau survei lokasi.`,
};

export default function KontakPage() {
  return (
    <main className="w-full">
      {/* Header */}
      <section className="bg-hutan text-white py-16 text-center relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <span className="font-serif text-sm uppercase tracking-widest text-emas-soft font-semibold">
            Hubungi Kami
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mt-2">
            Kontak Marketing
          </h1>
        </div>
        <div className="absolute inset-0 bg-hutan-ink/30 z-0" />
      </section>

      {/* Form & Map Grid */}
      <section className="py-16 md:py-24 bg-white text-left">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Content - Info */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <h2 className="font-serif text-2xl font-bold text-hutan">
                  Mari Berdiskusi
                </h2>
                <p className="text-sm text-arang/80 leading-relaxed">
                  Apabila ada pertanyaan seputar spesifikasi teknis, skema
                  pembayaran bertahap tanpa bank, legalitas sertifikat, atau
                  ingin membuat janji temu kunjungan lokasi, tim expert kami
                  siap melayani Anda.
                </p>
              </div>

              {/* Items */}
              <div className="flex flex-col gap-4">
                {/* WA */}
                <div className="flex gap-3 items-start bg-embun/30 p-4 border border-line rounded-xl">
                  <Phone className="size-5 text-emas shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <span className="font-semibold text-hutan block">
                      WhatsApp Sales
                    </span>
                    <a
                      href={`https://wa.me/${siteConfig.waNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emas hover:underline font-semibold"
                    >
                      +{siteConfig.waNumber}
                    </a>
                  </div>
                </div>

                {/* Alamat */}
                <div className="flex gap-3 items-start bg-embun/30 p-4 border border-line rounded-xl">
                  <MapPin className="size-5 text-emas shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <span className="font-semibold text-hutan block">
                      Lokasi Cluster
                    </span>
                    <p className="text-arang/80">{location.address}</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-3 items-start bg-embun/30 p-4 border border-line rounded-xl">
                  <Mail className="size-5 text-emas shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <span className="font-semibold text-hutan block">
                      E-mail
                    </span>
                    <p className="text-arang/80">info@balelembur.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Form */}
            <div className="lg:col-span-7 bg-embun/10 p-6 md:p-8 rounded-2xl border border-line shadow-xs">
              <h3 className="font-serif text-xl font-bold text-hutan mb-2">
                Kirim Formulir Minat
              </h3>
              <p className="text-xs text-arang/60 mb-6">
                Silakan isi data Anda secara akurat. Tim kami akan menghubungi
                Anda di WhatsApp.
              </p>
              <LeadForm context="kontak" />
            </div>
          </div>
        </div>
      </section>

      {/* Map Embed Section */}
      <section className="py-12 bg-embun/50 border-t border-line">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="rounded-2xl overflow-hidden border border-line shadow-xs aspect-video w-full relative">
            <iframe
              src={location.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Bale Lembur Location Map"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
