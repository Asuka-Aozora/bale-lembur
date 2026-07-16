export function formatRupiah(
  amount: number,
  showPrefix: boolean = true,
): string {
  const formatted = new Intl.NumberFormat("id-ID").format(amount);
  return showPrefix ? `Rp ${formatted}` : formatted;
}

/** "425 Juta-an" style display used on cards/hero. Assumes value in rupiah. */
export function formatJuta(amount: number): string {
  return `${Math.round(amount / 1000000)} Juta-an`;
}

export function formatPriceRange(
  priceStart: number | null,
  priceEnd: number | null,
): string {
  if (!priceStart) return "Harga Belum Tersedia";

  const formatPrice = (price: number) => {
    if (price >= 1000000000) {
      return `Rp ${(price / 1000000000).toFixed(
        price % 1000000000 === 0 ? 0 : 1,
      )} M`;
    } else if (price >= 1000000) {
      return `Rp ${(price / 1000000).toFixed(
        price % 1000000 === 0 ? 0 : 1,
      )} Juta`;
    }
    return formatRupiah(price);
  };

  if (!priceEnd || priceStart === priceEnd) {
    return `Mulai ${formatPrice(priceStart)}`;
  }

  return `${formatPrice(priceStart)} - ${formatPrice(priceEnd)}`;
}

export function formatDate(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function formatDateTime(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "...";
}
