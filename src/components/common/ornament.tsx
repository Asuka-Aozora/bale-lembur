import { cn } from "@/lib/utils";

/**
 * Small gold leaf/padi motif used above main section headings.
 * Decorative only — hidden from assistive tech.
 */
export function Ornament({ className }: { className?: string }) {
  return (
    <svg
      width="28"
      height="16"
      viewBox="0 0 28 16"
      fill="none"
      aria-hidden="true"
      className={cn("mx-auto text-emas", className)}
    >
      <path
        d="M14 2 C14 8, 10 11, 4 12 C10 12, 14 14, 14 14 C14 14, 18 12, 24 12 C18 11, 14 8, 14 2 Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M14 3 V13"
        stroke="var(--hutan)"
        strokeWidth="0.8"
        opacity="0.5"
      />
    </svg>
  );
}
