import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function AboutBrief() {
  return (
    <section className="py-16 md:py-24 bg-white border-y border-line">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Images Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-line">
              <Image
                src="/images/kopi-interior.jpg"
                alt="Bale Lembur Kopi Interior"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-line translate-y-6">
              <Image
                src="/images/land-view.jpg"
                alt="Pemandangan Lahan Bale Lembur Padaasih"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="flex flex-col gap-6 lg:pl-6">
            <span className="font-serif text-sm uppercase tracking-widest text-emas font-semibold">
              Kisah di Balik Lembur
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-hutan leading-tight">
              Tempat Pulang yang Adem & Menentramkan Hati
            </h2>
            <div className="text-arang/85 text-sm md:text-base space-y-4 leading-relaxed">
              <p>
                Diambil dari bahasa Sunda, <strong>Bale</strong> bermakna
                balai/tempat berkumpul, dan <strong>Lembur</strong> berarti
                kampung halaman. Bale Lembur Padaasih didirikan sebagai oase
                bagi Anda yang merindukan suasana kepulangan yang damai, asri,
                dan jauh dari kebisingan kota.
              </p>
              <p>
                Salah satu keunikan utama kami adalah hadirnya{" "}
                <strong>Bale Lembur Kopi</strong> di jantung kawasan cluster.
                Ini bukan sekadar kedai kopi, melainkan ruang komunal hangat
                bagi para penghuni untuk bertetangga, bercerita, dan
                berkolaborasi dalam balutan udara sejuk khas Cisarua.
              </p>
            </div>
            <div className="flex gap-4 mt-2">
              <Button asChild variant="default">
                <Link href="/tentang">Pelajari Selengkapnya</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
