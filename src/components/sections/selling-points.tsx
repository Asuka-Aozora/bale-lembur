import { Ban, Coffee, DoorOpen, FileText, Landmark } from "lucide-react";
import { Ornament } from "@/components/common/ornament";

const points = [
  {
    icon: FileText,
    title: "SHM",
    desc: "Sertifikat Hak Milik aman & terpercaya",
  },
  {
    icon: Landmark,
    title: "Tanpa Bank",
    desc: "Pembayaran langsung dengan developer",
  },
  {
    icon: Ban,
    title: "Tanpa Riba",
    desc: "Transaksi sesuai syariah",
  },
  {
    icon: DoorOpen,
    title: "One Gate System",
    desc: "Keamanan 24 jam dan lingkungan tertata",
  },
  {
    icon: Coffee,
    title: "Bale Lembur Kopi",
    desc: "Fasilitas kopi & ruang komunitas",
  },
];

export function SellingPoints() {
  return (
    <section className="py-16 md:py-24 bg-embun">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Ornament className="mb-3" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-hutan">
            Mengapa Bale Lembur?
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {points.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                className="flex flex-col items-center text-center p-6 bg-cream border border-line rounded-2xl hover:border-emas/60 hover:shadow-sm transition-all"
              >
                <div className="size-14 rounded-full border border-line bg-white flex items-center justify-center mb-4 text-hutan">
                  <Icon className="size-6" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-base font-bold text-hutan leading-tight">
                  {point.title}
                </h3>
                <p className="text-xs text-arang/65 mt-1.5 leading-relaxed">
                  {point.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
