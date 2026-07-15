export function BuyingSteps() {
  const steps = [
    {
      num: "01",
      title: "Pilih Unit",
      desc: "Konsultasi kavling bersama sales",
    },
    { num: "02", title: "Booking Fee", desc: "Hanya Rp2.000.000 saja" },
    {
      num: "03",
      title: "PPJB Notaris",
      desc: "Legalitas akad syariah tertulis",
    },
    {
      num: "04",
      title: "DP & Pembangunan",
      desc: "Mulai cicilan/DP langsung ke developer",
    },
    {
      num: "05",
      title: "Pembangunan",
      desc: "Estimasi selesai indent 3-4 bulan",
    },
    { num: "06", title: "Pelunasan", desc: "Tanpa bunga/denda sita" },
    {
      num: "07",
      title: "AJB & Sertifikat",
      desc: "Balik nama kepemilikan SHM",
    },
    { num: "08", title: "Serah Terima", desc: "Penyerahan kunci & hak huni" },
  ];

  return (
    <section className="py-16 md:py-24 bg-white border-b border-line">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-serif text-sm uppercase tracking-widest text-emas font-semibold">
            Proses Pembelian
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-hutan mt-2">
            8 Langkah Kepemilikan Mudah
          </h2>
          <p className="text-arang/75 text-sm md:text-base mt-4">
            Proses teratur, syariah, dan transparan dari awal pemesanan hingga
            serah terima kunci.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {steps.map((step) => (
            <div
              key={step.num}
              className="relative p-6 bg-embun/30 border border-line rounded-2xl flex flex-col gap-2 group hover:border-emas transition-colors"
            >
              <span className="font-serif text-3xl font-extrabold text-emas/40 group-hover:text-emas/70 transition-colors">
                {step.num}
              </span>
              <h3 className="font-serif font-bold text-hutan text-base md:text-lg">
                {step.title}
              </h3>
              <p className="text-xs text-arang/70 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
