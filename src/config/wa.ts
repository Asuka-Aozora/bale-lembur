import { siteConfig } from "./site";

export function waMessage(
  context: string,
  values?: { name?: string; type?: string; plan?: string },
): string {
  const base = `Sampurasun Admin ${siteConfig.name}, `;

  if (context === "hero") {
    return `${base}saya tertarik ingin mengetahui informasi lebih lanjut mengenai perumahan di Padaasih.`;
  }
  if (context === "tipe-45") {
    return `${base}saya tertarik dengan Tipe 45/75 (Awal yang Hangat). Bisa kirimkan brosur detailnya?`;
  }
  if (context === "tipe-60") {
    return `${base}saya tertarik dengan Tipe 60/95 (Ruang yang Tumbuh Bersamamu). Bisa kirimkan brosur detailnya?`;
  }
  if (context === "lokasi") {
    return `${base}saya ingin menjadwalkan kunjungan/survei lokasi perumahan Bale Lembur di Padaasih.`;
  }
  if (context === "faq") {
    return `${base}ada hal yang ingin saya tanyakan di luar daftar FAQ.`;
  }
  if (context === "lead-form" && values) {
    const { name, type, plan } = values;
    const typeLabel =
      type === "45" ? "Tipe 45" : type === "60" ? "Tipe 60" : "Belum Tahu";
    const planLabel =
      plan === "ditinggali"
        ? "Ditinggali"
        : plan === "investasi"
          ? "Investasi"
          : "Lihat-lihat";
    return `${base}nama saya ${name || ""}. Saya tertarik dengan ${typeLabel} untuk rencana ${planLabel}. Mohon hubungi saya kembali.`;
  }

  return `${base}saya tertarik dengan perumahan Bale Lembur.`;
}

export function waLink(phone: string, message: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
