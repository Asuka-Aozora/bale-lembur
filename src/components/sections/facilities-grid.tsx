import {
  Coffee,
  DoorOpen,
  ShieldCheck,
  Trees,
  Video,
  Wifi,
} from "lucide-react";
import { facilities } from "@/config/facilities";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  coffee: Coffee,
  "shield-check": ShieldCheck,
  video: Video,
  wifi: Wifi,
  trees: Trees,
  "door-open": DoorOpen,
};

export function FacilitiesGrid() {
  return (
    <section className="py-16 md:py-24 bg-white border-b border-line">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-serif text-sm uppercase tracking-widest text-emas font-semibold">
            Fasilitas Kawasan
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-hutan mt-2">
            Kenyamanan Di Dalam Cluster
          </h2>
          <p className="text-arang/75 text-sm md:text-base mt-4">
            Kami menghadirkan fasilitas penunjang kenyamanan aktivitas harian
            dan keamanan keluarga Anda.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {facilities.map((fac) => {
            const Icon = iconMap[fac.icon] || Coffee;
            return (
              <div
                key={fac.label}
                className="flex flex-col items-center justify-center text-center p-6 bg-embun/30 border border-line rounded-2xl hover:bg-embun/50 transition-colors"
              >
                <div className="size-12 rounded-full bg-hutan/10 text-hutan flex items-center justify-center mb-4">
                  <Icon className="size-6" />
                </div>
                <span className="text-sm font-semibold font-serif text-hutan leading-tight">
                  {fac.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
