import { REVIEWS } from '../data/lumora';
import { LabImage } from './LabImage';
import { RevealSection } from './RevealSection';

export function ReviewsSection() {
  return (
    <RevealSection
      id="reviews"
      className="bg-lab-surface py-20 px-6 border-y border-lab-border"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-10">
        <div>
          <span className="font-tech-mono text-xs uppercase tracking-widest text-glacier">
            VERIFIED FEEDBACK
          </span>
          <h2 className="font-tech-display text-3xl md:text-4xl font-bold mt-2">
            Results from real routines.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-lab-card border border-lab-border rounded-xl p-6 flex flex-col justify-between gap-6 h-full hover:border-glacier/50 transition-colors"
            >
              <p className="text-sm text-lab-ink leading-relaxed">"{review.quote}"</p>
              <div className="flex items-center gap-3 pt-3 border-t border-lab-border">
                <LabImage
                  src={review.avatar}
                  alt={review.name}
                  fallbackVariant="avatar"
                  className="w-10 h-10 rounded-full object-cover shrink-0 bg-lab-bg"
                />
                <div>
                  <p className="text-sm font-bold text-lab-ink">{review.name}</p>
                  <p className="font-tech-mono text-xs text-lab-muted">{review.city}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
