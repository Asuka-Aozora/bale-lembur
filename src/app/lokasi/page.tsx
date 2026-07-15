import { Car, Compass, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/final-cta";
import { location } from "@/config/location";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Akses & Lokasi Kawasan",
  description: `Detail akses jalan, estimasi waktu tempuh berkendara, dan titik peta lokasi cluster ${siteConfig.name} Padaasih Cisarua KBB.`,
};

export default function LokasiPage() {
  return (
    <main className="w-full">
      {/* Header */}
      <section className="bg-hutan text-white py-16 text-center relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <span className="font-serif text-sm uppercase tracking-widest text-emas-soft font-semibold">
            Peta Lokasi
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mt-2">
            Akses & Lokasi
          </h1>
        </div>
        <div className="absolute inset-0 bg-hutan-ink/30 z-0" />
      </section>

      {/* Main Info */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Content - Access details */}
            <div className="lg:col-span-6 flex flex-col gap-8 text-left">
              <div className="flex flex-col gap-4">
                <h2 className="font-serif text-2xl font-bold text-hutan">
                  Lokasi Asri & Bebas Banjir
                </h2>
                <p className="text-sm md:text-base text-arang/80 leading-relaxed">
                  Bale Lembur Padaasih terletak di kawasan dataran tinggi sejuk
                  pegunungan Kabupaten Bandung Barat. Menawarkan suasana hening
                  pedesaan yang tenang berbalut udara segar yang bersih, namun
                  tetap memiliki jarak tempuh dekat menuju pusat Kota Cimahi dan
                  kawasan wisata Lembang.
                </p>
              </div>

              {/* Address */}
              <div className="flex gap-3 items-start bg-embun/30 p-4 border border-line rounded-xl">
                <MapPin className="size-5 text-emas shrink-0 mt-0.5" />
                <div className="text-sm">
                  <span className="font-semibold text-hutan block mb-1">
                    Alamat Lengkap
                  </span>
                  <p className="text-arang/80">{location.address}</p>
                </div>
              </div>

              {/* Access details */}
              <div className="flex flex-col gap-4">
                <span className="text-xs uppercase tracking-wider text-emas font-bold font-serif">
                  Akses Berkendara (Estimasi)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {location.driveTimes.map((time, idx) => (
                    <div
                      key={idx}
                      className="flex gap-2.5 items-center text-sm text-arang/80 border-b border-line pb-2"
                    >
                      <Car className="size-4.5 text-hutan shrink-0" />
                      <span>
                        {time.label}: <strong>±{time.minutes} Mnt</strong>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nearby POIs */}
              <div className="flex flex-col gap-4">
                <span className="text-xs uppercase tracking-wider text-emas font-bold font-serif">
                  Fasilitas & POI Sekitar (Kecil)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {location.pois.map((poi, idx) => (
                    <div
                      key={idx}
                      className="flex gap-2.5 items-center text-sm text-arang/80 border-b border-line pb-2"
                    >
                      <Compass className="size-4.5 text-hutan shrink-0" />
                      <span>
                        {poi.name}: <strong>±{poi.minutes} Mnt</strong>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Content - Map Embed */}
            <div className="lg:col-span-6 w-full sticky top-24">
              <div className="rounded-2xl overflow-hidden border border-line shadow-xs aspect-square w-full relative">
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
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <FinalCta />
    </main>
  );
}
