import { ArrowRight, Bath, BedDouble, Car } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Ornament } from "@/components/common/ornament";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { pricing } from "@/config/pricing";
import { units } from "@/config/units";
import { formatJuta } from "@/lib/format";

export function UnitCards() {
  return (
    <section id="tipe" className="py-16 md:py-24 bg-cream scroll-mt-20">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Ornament className="mb-3" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-hutan">
            Pilihan Type Rumah
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {units.map((unit) => {
            const price = pricing[unit.priceKey];

            return (
              <Card
                key={unit.slug}
                className="group flex flex-col overflow-hidden bg-white"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={unit.images[0]}
                    alt={`Fasad ${unit.name} Bale Lembur Padaasih`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {unit.badge && (
                    <Badge
                      variant={unit.badge.variant}
                      className="absolute top-4 left-4 z-10 shadow-xs"
                    >
                      {unit.badge.label}
                    </Badge>
                  )}
                </div>

                <div className="flex flex-1 flex-col gap-4 px-6 pb-6">
                  <h3 className="font-serif text-2xl font-bold text-hutan">
                    {unit.name.startsWith("Tipe")
                      ? unit.name.replace("Tipe", "Type")
                      : unit.name}
                  </h3>

                  {/* Specs */}
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-arang/70">
                    <span className="flex items-center gap-1.5">
                      <BedDouble
                        className="size-4 text-hutan"
                        strokeWidth={1.5}
                      />
                      {unit.bedrooms} KT
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Bath className="size-4 text-hutan" strokeWidth={1.5} />
                      {unit.bathrooms} KM
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Car className="size-4 text-hutan" strokeWidth={1.5} />
                      Carport
                    </span>
                  </div>

                  {/* Price + link */}
                  <div className="flex items-end justify-between mt-auto pt-2">
                    <div>
                      <p className="text-[0.7rem] uppercase tracking-wider text-arang/50 font-semibold">
                        Mulai
                      </p>
                      <p className="font-serif text-xl font-bold text-emas">
                        {formatJuta(price.promo)}
                      </p>
                    </div>
                    <Link
                      href={`/tipe/${unit.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-hutan hover:text-emas transition-colors"
                    >
                      Lihat Detail
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Lihat Semua Type */}
        <div className="flex justify-center mt-10">
          <Button asChild variant="default">
            <Link href="/tipe/45">
              Lihat Semua Type
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
