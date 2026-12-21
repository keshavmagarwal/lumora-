import { INGREDIENTS } from '../data/lumora';
import { RevealSection } from './RevealSection';

export function IngredientsSection() {
  return (
    <RevealSection
      id="ingredients"
      className="bg-lab-surface py-20 px-6 border-y border-lab-border"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-10">
        <div>
          <span className="font-tech-mono text-xs uppercase tracking-widest text-glacier">
            ACTIVE LAB
          </span>
          <h2 className="font-tech-display text-3xl md:text-4xl font-bold mt-2 text-balance">
            Four proven actives, zero filler.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {INGREDIENTS.map((ingredient) => (
            <article
              key={ingredient.id}
              className="bg-lab-bg border border-lab-border rounded-xl p-6 flex flex-col gap-2 hover:border-glacier/60 transition-colors h-full"
            >
              <span className="font-tech-mono text-xs text-glacier tabular-nums">
                {ingredient.concentration}
              </span>
              <h3 className="font-tech-display text-lg font-bold text-lab-ink">
                {ingredient.name}
              </h3>
              <p className="text-sm text-lab-muted leading-relaxed">{ingredient.description}</p>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
