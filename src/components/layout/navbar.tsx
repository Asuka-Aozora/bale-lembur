"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { waLink, waMessage } from "@/config/wa";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/tentang", label: "Tentang" },
  { href: "/#tipe", label: "Type Rumah" },
  { href: "/lokasi", label: "Lokasi" },
  { href: "/galeri", label: "Galeri" },
  { href: "/faq", label: "FAQ" },
  { href: "/kontak", label: "Kontak" },
];

function BrandMark() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      {/* Julang-ngapak roof mark */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="text-hutan shrink-0"
      >
        <path d="M16 4 L28 15 L24 15 L16 8 L8 15 L4 15 Z" fill="currentColor" />
        <path
          d="M16 12 L23 18 V27 H9 V18 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M14 27 V21 H18 V27"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-base font-bold text-hutan tracking-[0.2em]">
          BALE
        </span>
        <span className="font-serif text-base font-bold text-hutan tracking-[0.2em]">
          LEMBUR
        </span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const waContactLink = waLink(siteConfig.waNumber, waMessage("global"));

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-line bg-embun/95 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <BrandMark />

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors",
                    isActive
                      ? "text-hutan font-semibold"
                      : "text-arang/70 hover:text-hutan",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}

            <Button asChild variant="default" size="sm">
              <a href={waContactLink} target="_blank" rel="noopener noreferrer">
                Chat WhatsApp
                <ArrowRight className="size-4" />
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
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
                Chat WhatsApp
                <ArrowRight className="size-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
