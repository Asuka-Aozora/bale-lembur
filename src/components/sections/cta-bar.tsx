import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { waLink, waMessage } from "@/config/wa";

export function CtaBar() {
  const waContactLink = waLink(siteConfig.waNumber, waMessage("global"));

  return (
    <section className="bg-hutan-deep text-embun">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex size-11 shrink-0 rounded-full bg-whatsapp/20 text-whatsapp items-center justify-center">
              <MessageCircle className="size-6" />
            </div>
            <div>
              <p className="font-serif text-lg md:text-xl font-bold text-white">
                Siap Menemukan Rumah yang Menenangkan Hati?
              </p>
              <p className="text-sm text-embun/70">
                Chat WhatsApp sekarang atau jadwalkan survey!
              </p>
            </div>
          </div>
          <Button asChild variant="whatsapp" className="shrink-0">
            <a href={waContactLink} target="_blank" rel="noopener noreferrer">
              Chat WhatsApp
              <ArrowRight className="size-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
