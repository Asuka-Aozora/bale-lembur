export function TrustBar() {
  const items = [
    { label: "Sertifikat SHM", desc: "Legalitas aman & terjamin" },
    { label: "Skema Murni Syariah", desc: "Tanpa Bank, Tanpa Bunga" },
    { label: "Booking Hanya Rp2 Juta", desc: "Langsung proses ke Notaris" },
    { label: "Kawasan Eksklusif", desc: "Hanya 15 unit fase awal" },
  ];

  return (
    <section className="bg-kabut border-y border-line py-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {items.map((item, index) => (
            <div key={item.label} className="flex flex-col gap-1">
              <span className="font-serif font-bold text-hutan text-base md:text-lg">
                {item.label}
              </span>
              <span className="text-xs text-arang/60">{item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
