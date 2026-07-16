import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function AboutBrief() {
  return (
    <section className="py-16 md:py-24 bg-hutan text-embun">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Image - Left */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/10 shadow-lg">
            <Image
              src="/images/kopi-interior.jpg"
              alt="Bale Lembur Kopi ruang komunitas penghuni Padaasih"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Text - Right */}
          <div className="flex flex-col gap-5">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white leading-tight">
              Lebih dari Sekadar Rumah
            </h2>
            <p className="text-embun/80 text-sm md:text-base leading-relaxed max-w-lg">
              Bale Lembur bukan hanya tempat tinggal, tapi gaya hidup.
              Dikelilingi alam hijau, fasilitas lengkap, dan komunitas yang
              hangat. Di jantung kawasan hadir Bale Lembur Kopi &mdash; ruang
              bersama tempat tetangga bertemu dan pagi dimulai dengan hangat.
            </p>
            <div className="mt-2">
              <Button
                asChild
                variant="outline"
                className="border-emas text-emas-soft hover:bg-emas hover:text-white bg-transparent"
              >
                <Link href="/tentang">
                  Selengkapnya
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
