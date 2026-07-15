import { Car, MapPin, Navigation } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { location } from "@/config/location";

export function LocationPreview() {
  return (
    <section className="py-16 md:py-24 bg-embun/50 border-b border-line">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text & POIs - Left */}
          <div className="flex flex-col gap-6">
            <div>
              <span className="font-serif text-sm uppercase tracking-widest text-emas font-semibold">
                Akses & Lokasi
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-hutan mt-2 leading-tight">
                Terletak Strategis di Padaasih, Cisarua
              </h2>
              <p className="text-arang/75 text-sm md:text-base mt-4 leading-relaxed">
                Menikmati ketenangan dataran tinggi pegunungan Bandung Barat
                dengan kemudahan akses menuju kota Cimahi dan destinasi Lembang.
              </p>
            </div>

            {/* Address bar */}
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-line">
              <MapPin className="size-5 text-emas shrink-0 mt-0.5" />
              <p className="text-sm text-arang/80 leading-normal">
                {location.address}
              </p>
            </div>

            {/* Core Drive Times */}
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-wider text-emas font-semibold font-serif">
                Estimasi Waktu Tempuh
              </span>
              <div className="grid grid-cols-2 gap-3">
                {location.driveTimes.slice(0, 4).map((time) => (
                  <div
                    key={time.label}
                    className="flex items-center gap-2 text-sm text-arang/80"
                  >
                    <Car className="size-4.5 text-hutan shrink-0" />
                    <span>
                      {time.label} <strong>(±{time.minutes} Mnt)</strong>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4 mt-2">
              <Button asChild variant="default">
                <Link href="/lokasi">Lihat Detail Akses & POI</Link>
              </Button>
            </div>
          </div>

          {/* Map Embed - Right */}
          <div>
            <div className="rounded-2xl overflow-hidden border border-line shadow-xs aspect-video sm:aspect-square lg:aspect-[4/3] relative">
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
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-line text-xs font-semibold flex items-center gap-1.5 text-hutan">
                <Navigation className="size-3.5 fill-current" />
                <span>Bebas Banjir & Sejuk</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
