import {
  Bath,
  BedDouble,
  Droplet,
  Home,
  Maximize,
  Ruler,
  Zap,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/lead/lead-form";
import { Badge } from "@/components/ui/badge";
import { pricing } from "@/config/pricing";
import { units } from "@/config/units";
import { formatRupiah } from "@/lib/format";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return [{ slug: "45" }, { slug: "60" }];
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const unit = units.find((u) => u.slug === slug);
  if (!unit) return { title: "Tipe Tidak Ditemukan" };

  return {
    title: `${unit.name} — ${unit.tagline}`,
    description: `Spesifikasi detail, ukuran tanah/bangunan, dan promo harga unit ${unit.name} di Bale Lembur Padaasih.`,
  };
}

export default async function UnitDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const unit = units.find((u) => u.slug === slug);

  if (!unit) {
    notFound();
  }

  const price = pricing[unit.priceKey];

  return (
    <main className="w-full">
      {/* Hero Banner */}
      <section className="bg-hutan text-white py-16 text-center relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <span className="font-serif text-sm uppercase tracking-widest text-emas-soft font-semibold">
            Detail Hunian
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mt-2">
            {unit.name}
          </h1>
          <p className="text-sm md:text-base text-embun/80 mt-2 italic font-serif">
            &ldquo;{unit.tagline}&rdquo;
          </p>
        </div>
        <div className="absolute inset-0 bg-hutan-ink/30 z-0" />
      </section>

      {/* Main Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Content - Details */}
            <div className="lg:col-span-7 flex flex-col gap-8 text-left">
              {/* Photo Showcase */}
              <div className="grid grid-cols-1 gap-4">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line">
                  <Image
                    src={unit.images[0]}
                    alt={`${unit.name} Utama`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {unit.images.slice(1).map((img, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-line"
                    >
                      <Image
                        src={img}
                        alt={`${unit.name} Detail ${idx + 1}`}
                        fill
                        sizes="(max-width: 768px) 50vw, 30vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Features / Specs grid */}
              <div className="border-t border-b border-line py-6">
                <h2 className="font-serif text-xl font-bold text-hutan mb-4">
                  Spesifikasi Utama
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                  <div className="flex flex-col gap-1 items-start">
                    <span className="text-xs text-arang/50 uppercase tracking-wider font-semibold">
                      Luas Tanah (LT)
                    </span>
                    <span className="text-base font-bold text-hutan flex items-center gap-1.5 font-serif">
                      <Ruler className="size-4 text-emas" />
                      {unit.landSize} m²
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 items-start">
                    <span className="text-xs text-arang/50 uppercase tracking-wider font-semibold">
                      Luas Bangunan (LB)
                    </span>
                    <span className="text-base font-bold text-hutan flex items-center gap-1.5 font-serif">
                      <Home className="size-4 text-emas" />
                      {unit.buildingSize} m²
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 items-start">
                    <span className="text-xs text-arang/50 uppercase tracking-wider font-semibold">
                      Kamar Tidur
                    </span>
                    <span className="text-base font-bold text-hutan flex items-center gap-1.5 font-serif">
                      <BedDouble className="size-4 text-emas" />
                      {unit.bedrooms} KT
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 items-start">
                    <span className="text-xs text-arang/50 uppercase tracking-wider font-semibold">
                      Kamar Mandi
                    </span>
                    <span className="text-base font-bold text-hutan flex items-center gap-1.5 font-serif">
                      <Bath className="size-4 text-emas" />
                      {unit.bathrooms} KM
                    </span>
                  </div>
                </div>
              </div>

              {/* Structural Specification */}
              <div>
                <h2 className="font-serif text-xl font-bold text-hutan mb-4">
                  Spesifikasi Teknis
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-arang/80 leading-relaxed">
                  {unit.buildSpec.map((spec, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-emas shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Content - Pricing & Form */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Pricing Box */}
              <div className="border border-line rounded-2xl p-6 bg-embun/20 text-left">
                <span className="text-xs uppercase tracking-wider text-arang/50">
                  Daftar Harga Jual
                </span>
                <div className="flex flex-col mt-2">
                  <span className="text-sm text-arang/50 line-through">
                    {formatRupiah(price.strikethrough)}
                  </span>
                  <span className="text-2xl font-serif font-bold text-emas">
                    {formatRupiah(price.promo)}
                  </span>
                </div>
                <div className="mt-4 pt-4 border-t border-line flex flex-col gap-2 text-xs text-arang/75">
                  <div className="flex items-center gap-2">
                    <Zap className="size-4 text-emas shrink-0" />
                    <span>Termasuk bonus Kitchen Set</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplet className="size-4 text-emas shrink-0" />
                    <span>Air bor sibel bersih lancar</span>
                  </div>
                </div>
              </div>

              {/* Booking Lead Form */}
              <div className="border border-line rounded-2xl p-6 bg-white shadow-sm text-left">
                <h3 className="font-serif text-lg font-bold text-hutan mb-2">
                  Minat dengan Tipe Ini?
                </h3>
                <p className="text-xs text-arang/60 mb-6">
                  Isi formulir singkat ini. Kami akan mengirimkan pricelist
                  lengkap dan brosur ke WhatsApp Anda.
                </p>
                <LeadForm
                  context={slug === "45" ? "tipe-45" : "tipe-60"}
                  buttonText="Minta Brosur & Brosur Tipe Ini"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
