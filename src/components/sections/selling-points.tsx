import { Ban, Shield, Sparkles } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SellingPoints() {
  const points = [
    {
      icon: Ban,
      title: "Skema Tanpa Riba",
      desc: "Tidak ada keterlibatan bank, BI Checking, bunga, denda sita, asuransi, maupun akad bathil. Pembayaran murni cash keras atau cash bertahap langsung ke developer.",
    },
    {
      icon: Sparkles,
      title: "Sejuk & Tenang",
      desc: "Berlokasi di kawasan asri Padaasih, Cisarua, dengan ketinggian yang memberikan udara dingin pegunungan, pemandangan lembah, serta bebas banjir.",
    },
    {
      icon: Shield,
      title: "Legalitas Aman & Jelas",
      desc: "Tanah berstatus sertifikat SHM pecah per kavling. Transaksi didukung oleh PPJB Notaris sejak pembayaran booking fee dan pembayaran awal.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-embun/50">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-hutan">
            Mengapa Memilih Bale Lembur?
          </h2>
          <p className="text-arang/75 text-sm md:text-base mt-4">
            Kami mengutamakan ketentraman kepemilikan Anda baik dari sisi
            syariah finansial maupun kualitas lingkungan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {points.map((point) => {
            const Icon = point.icon;
            return (
              <Card
                key={point.title}
                className="bg-white border-line shadow-xs"
              >
                <CardHeader className="flex flex-col items-center text-center pb-2">
                  <div className="size-12 rounded-full bg-hutan/10 text-hutan flex items-center justify-center mb-4">
                    <Icon className="size-6" />
                  </div>
                  <CardTitle className="text-xl font-serif text-hutan">
                    {point.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-arang/75 leading-relaxed">
                    {point.desc}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
