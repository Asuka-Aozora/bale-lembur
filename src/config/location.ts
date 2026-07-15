import type { LocationConfig } from "@/types/content";

// TODO(owner): Verify exact Google Maps pin and embed URL
export const location: LocationConfig = {
  address: "Jl. Curug Panganten, Padaasih, Cisarua, Kabupaten Bandung Barat",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.428236173005!2d107.575!3d-6.837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTAnMTMuMiJTIDEwN8KwMzQnMzAuMCJF!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid",
  driveTimes: [
    { label: "Kota Cimahi / Pemkot", minutes: 12 },
    { label: "RSUD Cibabat", minutes: 16 },
    { label: "Wisata Lembang", minutes: 22 },
    { label: "Tol Baros / Pasteur", minutes: 20 },
    { label: "Stasiun Cimahi", minutes: 20 },
    { label: "Bandung Kota", minutes: 30 },
  ],
  pois: [
    { name: "Project Coffee", minutes: 5 },
    { name: "Sewa Kebaya Cimahi", minutes: 4 },
    { name: "Cimahi City View", minutes: 6 },
    { name: "Masjid Jami Al-Hikmah", minutes: 6 },
    { name: "FIMS Arena", minutes: 8 },
    { name: "Yayasan Ubaydillah Al Bisyri Ponpes", minutes: 5 },
  ],
};
