import type { FaqItem } from "@/types/content";

interface FaqAccordionProps {
  items: FaqItem[];
  limit?: number;
}

export function FaqAccordion({ items, limit }: FaqAccordionProps) {
  const displayItems = limit ? items.slice(0, limit) : items;

  return (
    <div className="flex flex-col gap-4 text-left max-w-3xl mx-auto">
      {displayItems.map((item, idx) => (
        <details
          key={idx}
          className="group border border-line bg-white rounded-xl p-4 transition-colors duration-200 [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="font-serif font-semibold text-hutan text-base md:text-lg cursor-pointer flex justify-between items-center outline-hidden select-none list-none">
            <span>{item.q}</span>
            <span className="ml-2 text-emas group-open:rotate-180 transition-transform duration-200 shrink-0">
              ▼
            </span>
          </summary>
          <p className="mt-3 text-sm text-arang/75 leading-relaxed pl-1">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}
