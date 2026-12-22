import { ExternalLink, Star } from 'lucide-react';
import type { BakeryConfig, CustomerReview } from '../types/bakery';

interface TestimonialsProps {
  reviews: CustomerReview[];
  config: BakeryConfig;
}

export function Testimonials({ reviews, config }: TestimonialsProps) {
  if (reviews.length === 0) return null;

  return (
    <section aria-labelledby="reviews-heading" className="py-14 sm:py-18 bg-[#FAF8F5] border-b border-[#E5DDD4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#6B2D2B] mb-2">
              Guest Notes
            </p>
            <h2 id="reviews-heading" className="font-display text-3xl font-semibold text-[#1F1A17]">
              Celebration Stories
            </h2>
            <p className="mt-1.5 text-sm text-[#5C534D]">
              Sample showcase notes are clearly labeled below until you add verified Google reviews in Settings.
            </p>
          </div>

          <a
            href={config.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#1F1A17] bg-white border border-[#D7CCC0] hover:border-[#6B2D2B] rounded-xl transition-colors whitespace-nowrap"
          >
            <span>Leave Us a Google Review</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="bg-white rounded-2xl border border-[#E5DDD4] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-0.5 text-[#9A5B47]" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'opacity-25'}`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-[#5C534D]">
                    {review.isSampleDemo ? 'Sample Showcase' : 'Verified Review'}
                  </span>
                </div>

                <p className="text-sm text-[#1F1A17] leading-relaxed">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#F2EDE7] flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#F2EDE7] text-[#6B2D2B] flex items-center justify-center text-xs font-semibold shrink-0">
                  {review.customerName
                    .split(/\s+/)
                    .filter((word) => /^[A-Za-z]/.test(word))
                    .slice(0, 2)
                    .map((n) => n[0].toUpperCase())
                    .join('')}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1F1A17] truncate">
                    {review.customerName}
                  </p>
                  <p className="text-xs text-[#5C534D] truncate">
                    {review.occasion} · {review.dateLabel}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
