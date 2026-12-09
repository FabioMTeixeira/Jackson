import { ExternalLink, Star } from "lucide-react";
import { BUSINESS, REVIEWS } from "@/lib/business-data";

export function ReviewsMasonry() {
  return (
    <section
      id="avaliacoes"
      className="border-b border-border bg-card/30 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Scoreboard */}
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-4xl font-extrabold tracking-tight uppercase text-foreground sm:text-5xl">
              5,0 estrelas em 24 avaliações no Google
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Todas as 24 avaliações registradas no perfil oficial são nota
              máxima (5★).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {BUSINESS.highlightChips.map((chip) => (
              <span
                key={chip.label}
                className="rounded-sm border border-border bg-card px-3 py-1 font-mono text-xs text-foreground"
              >
                {chip.label}
                {chip.count !== null && (
                  <span className="ml-1.5 text-primary tabular-nums">
                    ({chip.count})
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* 3-Column Masonry */}
        <div className="mt-10 columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          {REVIEWS.map((review) => (
            <article
              key={review.author}
              className="break-inside-avoid rounded-sm border border-border bg-card p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-0.5" aria-label="5 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-primary text-primary"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {review.time}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-foreground/95">
                &ldquo;{review.text}&rdquo;
              </p>

              {(review.tags.length > 0 || review.priceRange) && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {review.priceRange && (
                    <span className="rounded-sm bg-primary/15 px-2 py-0.5 font-mono text-xs text-primary tabular-nums">
                      {review.priceRange}
                    </span>
                  )}
                  {review.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm bg-secondary px-2 py-0.5 font-mono text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {review.ownerReply && (
                <div className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
                  <span className="font-mono text-xs uppercase tracking-wider text-primary">
                    Resposta de Jackson:
                  </span>{" "}
                  {review.ownerReply}
                </div>
              )}

              <div className="mt-4 border-t border-border pt-3 text-sm font-semibold text-foreground">
                {review.author}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-border bg-card px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-primary hover:text-primary cursor-pointer"
          >
            <span>Conferir todas as 24 avaliações no Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
