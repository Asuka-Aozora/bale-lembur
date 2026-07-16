import { Building2, Car, TrendingUp, Wind } from "lucide-react";

const features = [
  { icon: Wind, title: "Udara Sejuk", desc: "& Bebas Polusi" },
  { icon: Car, title: "10 Menit ke", desc: "Pusat Kota" },
  { icon: Building2, title: "Fasilitas Lengkap", desc: "dalam Kawasan" },
  { icon: TrendingUp, title: "Investasi Aman", desc: "& Menguntungkan" },
];

export function FeatureStrip() {
  return (
    <section className="bg-cream border-y border-line py-6">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="flex items-center gap-3">
                <div className="size-10 shrink-0 rounded-full bg-hutan/10 text-hutan flex items-center justify-center">
                  <Icon className="size-5" strokeWidth={1.5} />
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-hutan">
                    {feature.title}
                  </p>
                  <p className="text-xs text-arang/60">{feature.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
