import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <p className="font-serif text-sm uppercase tracking-[0.3em] text-emas">
        {siteConfig.place}
      </p>
      <h1 className="font-serif text-4xl text-hutan md:text-6xl">
        {siteConfig.name}
      </h1>
      <p className="max-w-md text-arang/70">{siteConfig.tagline}</p>
    </main>
  );
}
