import {Star} from 'lucide-react';
import type {ClinicReview} from '../data/clinicData';
import {buildMarqueeItems} from '../utils/clinicLogic';

interface ReviewsMarqueeProps {
  reviews: ClinicReview[];
  showReplies?: boolean;
  speedSeconds?: number;
}

export function ReviewsMarquee({
  reviews,
  showReplies = true,
  speedSeconds = 52,
}: ReviewsMarqueeProps) {
  const trackItems = buildMarqueeItems(reviews, 5);
  if (trackItems.length === 0) return null;

  return (
    <div
      className="reviews-marquee-shell py-3"
      aria-label="Scrolling verified Google reviews (pauses on hover)"
      data-testid="reviews-marquee"
    >
      <div
        className="reviews-marquee-track gap-5 pr-5"
        style={{animationDuration: `${speedSeconds}s`}}
      >
        {trackItems.map((review, index) => (
          <article
            key={`${review.id}-${index}`}
            className="hover-zoom-card flex w-[320px] shrink-0 flex-col justify-between rounded-2xl border border-[#E3E7E4] bg-white p-6 sm:w-[360px]"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-[#172121]">{review.author}</h3>
                  <p className="mt-0.5 text-xs text-[#657373]">
                    {review.badge} · {review.timeAgo}
                  </p>
                </div>
                <span
                  className="inline-flex shrink-0 text-[#C68A2B]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({length: review.rating}).map((_, starIdx) => (
                    <Star key={starIdx} size={12} fill="currentColor" strokeWidth={0} />
                  ))}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#364242]">
                &ldquo;{review.excerpt}&rdquo;
              </p>
            </div>

            <div className="mt-5 border-t border-[#EEF1EF] pt-3">
              <p className="text-[0.72rem] font-medium text-[#17544F]">
                {review.tags.join(' · ')}
              </p>
              {showReplies && review.ownerReply ? (
                <p className="mt-2 rounded-lg bg-[#F2F6F5] px-3 py-2 text-xs text-[#485656]">
                  <span className="font-semibold text-[#172121]">Clinic reply:</span>{' '}
                  {review.ownerReply}
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
