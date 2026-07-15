import { ArrowUpRight, Facebook, Instagram } from "lucide-react";
import Link from "next/link";
import { location } from "@/config/location";
import { siteConfig } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      href: siteConfig.socials.instagram,
      icon: Instagram,
      label: "Instagram",
    },
    {
      href: siteConfig.socials.tiktok,
      icon: "tiktok",
      label: "TikTok",
    },
    {
      href: siteConfig.socials.facebook,
      icon: Facebook,
      label: "Facebook",
    },
  ];

  return (
    <footer className="bg-hutan-deep text-embun border-t border-line mt-auto">
      {/* Julang-ngapak roof silhouette motif divider */}
      <div className="w-full flex justify-center py-6 opacity-30">
        <svg
          width="120"
          height="24"
          viewBox="0 0 120 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-emas"
        >
          <path d="M10 18 C 30 18, 45 6, 60 6 C 75 6, 90 18, 110 18" />
          <path d="M20 20 C 35 20, 48 10, 60 10 C 72 10, 85 20, 100 20" />
        </svg>
      </div>

      <div className="container mx-auto px-6 pb-12 pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Left Column - Lokasi & Hubungi */}
          <div>
            <h3 className="text-lg font-serif font-semibold text-emas mb-6 tracking-wide">
              Bale Lembur Padaasih
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <Link
                  href="/lokasi"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mb-3 hover:underline text-emas-soft"
                >
                  Lokasi Kami
                  <ArrowUpRight className="size-3.5" />
                </Link>
                <p className="text-sm text-embun/70 leading-relaxed">
                  {location.address}
                </p>
              </div>

              <div>
                <Link
                  href="/tentang"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mb-3 hover:underline text-emas-soft"
                >
                  Tentang Kami
                  <ArrowUpRight className="size-3.5" />
                </Link>
                <p className="text-sm text-embun/70 leading-relaxed">
                  {siteConfig.description}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Media Sosial & Kontak */}
          <div className="md:border-l md:border-embun/10 md:pl-12">
            <h3 className="text-lg font-serif font-semibold text-emas mb-6 tracking-wide">
              Hubungi Kami
            </h3>

            <div className="mb-6">
              <p className="text-sm text-embun/70 mb-1">
                Ingin konsultasi atau survei lokasi?
              </p>
              <a
                href={`https://wa.me/${siteConfig.waNumber}`}
                className="text-sm font-semibold hover:underline text-emas-soft"
                target="_blank"
                rel="noopener noreferrer"
              >
                Hubungi via WhatsApp: +{siteConfig.waNumber}
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="size-9 rounded-full bg-embun/10 hover:bg-embun/20 flex items-center justify-center transition-colors text-embun"
                  aria-label={social.label}
                >
                  {social.icon === "tiktok" ? (
                    <svg
                      className="size-4.5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  ) : (
                    <social.icon className="size-4.5" />
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-embun/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-embun/60">
            © Copyright {currentYear} {siteConfig.name}. Hak Cipta Dilindungi.
          </p>
          <div className="flex gap-4 text-xs text-embun/60">
            <Link href="/privacy" className="hover:underline">
              Kebijakan Privasi
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
