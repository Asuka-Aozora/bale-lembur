"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { waLink, waMessage } from "@/config/wa";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/tentang", label: "Tentang" },
    { href: "/harga", label: "Harga & Promo" },
    { href: "/lokasi", label: "Lokasi" },
    { href: "/galeri", label: "Galeri" },
    { href: "/progress", label: "Progress" },
    { href: "/faq", label: "FAQ" },
    { href: "/kontak", label: "Kontak" },
  ];

  const waContactLink = waLink(siteConfig.waNumber, waMessage("global"));

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-line bg-embun/95 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo / Wordmark */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold font-serif text-hutan tracking-wide">
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors pb-1",
                    isActive
                      ? "text-hutan border-b-2 border-hutan font-semibold"
                      : "text-arang/70 hover:text-hutan",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}

            <Button asChild variant="default">
              <a href={waContactLink} target="_blank" rel="noopener noreferrer">
                Hubungi Kami
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-arang/80"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300 ease-in-out",
            isOpen ? "max-h-[400px] pb-4" : "max-h-0",
          )}
        >
          <div className="flex flex-col space-y-3 pt-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-sm font-medium transition-colors py-1",
                    isActive
                      ? "text-hutan font-semibold"
                      : "text-arang/70 hover:text-hutan",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Button asChild className="w-full">
              <a href={waContactLink} target="_blank" rel="noopener noreferrer">
                Hubungi Kami
              </a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
