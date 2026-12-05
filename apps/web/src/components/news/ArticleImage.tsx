import { useState } from "react";
import type { ArticleCategory } from "../../types/article";
import { CATEGORY_LABELS } from "../../utils/constants";

interface ArticleImageProps {
  src: string | null;
  alt: string;
  sourceName?: string;
  category?: ArticleCategory;
  className?: string;
}

export function ArticleImage({
  src,
  alt,
  sourceName,
  category,
  className = "",
}: ArticleImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden border border-[var(--tp-border)] bg-[var(--tp-surface)] p-5 ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <span className="font-mono-meta relative text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--tp-accent)]">
          {category ? CATEGORY_LABELS[category] : "Tech Dispatch"}
        </span>
        <div className="relative">
          <p className="font-editorial text-xl font-semibold leading-tight text-[var(--tp-text)]">
            {sourceName || "TechPulse"}
          </p>
          <p className="font-mono-meta mt-1 text-[10px] uppercase tracking-wider text-[var(--tp-text-muted)]">
            Text Summary · No Feed Image
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
}
