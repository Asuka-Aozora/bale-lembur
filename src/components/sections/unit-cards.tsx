import { Bath, BedDouble, Maximize } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { pricing } from "@/config/pricing";
import { units } from "@/config/units";
import { formatRupiah } from "@/lib/format";

export function UnitCards() {
  return (
    <section id="tipe" className="py-16 md:py-24 bg-embun/20">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-serif text-sm uppercase tracking-widest text-emas font-semibold">
            Pilihan Hunian
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-hutan mt-2">
            Tipe Rumah Eksklusif
          </h2>
          <p className="text-arang/75 text-sm md:text-base mt-4">
            Dirancang dengan tata ruang optimal untuk memaksimalkan sirkulasi
            udara dan cahaya alami.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {units.map((unit) => {
            const price = pricing[unit.priceKey];

            return (
              <Card
                key={unit.slug}
                className="group flex flex-col h-full bg-white"
              >
                {/* Image Section */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={unit.images[0]}
                    alt={unit.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* Free Kitchen Set Badge */}
                  {unit.freeKitchenSet && (
                    <Badge
                      variant="emas"
                      className="absolute top-4 right-4 z-10 font-semibold shadow-xs"
                    >
                      Bonus Kitchen Set
                    </Badge>
                  )}
                  {/* Tipe Badge */}
                  <Badge
                    variant="default"
                    className="absolute bottom-4 left-4 z-10 font-bold bg-hutan border-transparent"
                  >
                    {unit.floors} Lantai
                  </Badge>
                </div>

                <CardContent className="pt-6 flex-1 flex flex-col gap-4">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-emas font-semibold font-serif">
                      {unit.tagline}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-hutan mt-1">
                      {unit.name}
                    </h3>
                  </div>

                  {/* Price */}
                  <div className="flex flex-col">
                    <span className="text-xs text-arang/50 line-through">
                      {formatRupiah(price.strikethrough)}
                    </span>
                    <span className="text-xl font-bold text-emas font-serif">
                      {formatRupiah(price.promo)}
                      <span className="text-xs text-arang/60 font-sans font-normal ml-1">
                        (Promo Fase Awal)
                      </span>
                    </span>
                  </div>

                  {/* Specs Summary */}
                  <div className="grid grid-cols-3 gap-2 border-y border-line py-3 mt-2 text-xs text-arang/70">
                    <div className="flex items-center gap-1.5 justify-center">
                      <Maximize className="size-4 text-hutan shrink-0" />
                      <span>LT {unit.landSize}m²</span>
                    </div>
                    <div className="flex items-center gap-1.5 justify-center">
                      <Maximize className="size-4 text-hutan shrink-0" />
                      <span>LB {unit.buildingSize}m²</span>
                    </div>
                    <div className="flex items-center gap-1.5 justify-center">
                      <BedDouble className="size-4 text-hutan shrink-0" />
                      <span>{unit.bedrooms} Kamar</span>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="flex gap-3">
                  <Button asChild variant="outline" className="flex-1">
                    <Link href={`/tipe/${unit.slug}`}>Detail Spesifikasi</Link>
                  </Button>
                  <Button asChild variant="default" className="flex-1">
                    <Link href="/kontak">Pesan Sekarang</Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
