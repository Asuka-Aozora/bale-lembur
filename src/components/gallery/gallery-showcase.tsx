"use client";

import Image from "next/image";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

interface GalleryImage {
  src: string;
  alt: string;
  category: string;
}

export function GalleryShowcase() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const images: GalleryImage[] = [
    {
      src: "/images/hero-aerial.jpg",
      alt: "Kawasan Bale Lembur Golden Hour",
      category: "Kawasan",
    },
    {
      src: "/images/gate.jpg",
      alt: "Gerbang Depan Cluster & Kedai Kopi",
      category: "Kawasan",
    },
    {
      src: "/images/tipe45-front.jpg",
      alt: "Fasad Tipe 45/75 Modern",
      category: "Unit",
    },
    {
      src: "/images/tipe60-front.jpg",
      alt: "Fasad Tipe 60/95 2 Lantai",
      category: "Unit",
    },
    {
      src: "/images/tipe60-rooftop.jpg",
      alt: "Rooftop Tipe 60 Pemandangan Gunung",
      category: "Unit",
    },
    {
      src: "/images/kopi-interior.jpg",
      alt: "Bale Lembur Kopi Kedai Komunal",
      category: "Fasilitas",
    },
    {
      src: "/images/land-view.jpg",
      alt: "Lahan Hijau Asri Padaasih Cisarua",
      category: "Lokasi",
    },
    {
      src: "/images/progress-build.jpg",
      alt: "Progress Pembangunan Fisik Unit",
      category: "Progress",
    },
    {
      src: "/images/progress-view.jpg",
      alt: "Pemandangan Sore dari Unit",
      category: "Lokasi",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6 max-w-5xl">
        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedImage(img)}
              className="group relative aspect-video sm:aspect-square overflow-hidden rounded-2xl border border-line text-left focus:outline-hidden focus:ring-2 focus:ring-hutan focus:ring-offset-2"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                className="object-cover group-hover:scale-103 transition-transform duration-300"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-hutan-ink/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-4">
                <span className="text-xs uppercase tracking-widest text-emas-soft font-bold font-serif">
                  {img.category}
                </span>
                <span className="text-sm font-semibold text-white mt-1">
                  {img.alt}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Lightbox Modal */}
        <Dialog
          open={!!selectedImage}
          onOpenChange={(open) => !open && setSelectedImage(null)}
        >
          <DialogContent className="max-w-3xl p-2 bg-hutan-ink border-transparent">
            {selectedImage && (
              <div className="flex flex-col gap-2">
                <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-hutan-ink">
                  <Image
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 80vw"
                    className="object-contain"
                  />
                </div>
                <div className="p-3 text-left">
                  <DialogTitle className="text-base font-semibold text-white">
                    {selectedImage.alt}
                  </DialogTitle>
                  <span className="text-xs uppercase tracking-widest text-emas-soft font-bold font-serif mt-1 block">
                    Kategori: {selectedImage.category}
                  </span>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
