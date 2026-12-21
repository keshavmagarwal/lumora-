import { WHY_HIGHLIGHTS, WHY_IMAGE } from '../data/lumora';
import { LabImage } from './LabImage';
import { RevealSection } from './RevealSection';

export function WhySection() {
  return (
    <RevealSection
      id="why-lumora"
      className="bg-lab-surface py-20 px-6 border-b border-lab-border"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden border border-lab-border bg-lab-card">
            <LabImage
              src={WHY_IMAGE.src}
              alt={WHY_IMAGE.alt}
              className="w-full h-80 object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6">
          <span className="font-tech-mono text-xs uppercase tracking-widest text-glacier">
            WHY LUMORA
          </span>
          <h2 className="font-tech-display text-3xl md:text-4xl font-bold text-balance leading-tight">
            Engineered for high-humidity cities and active routines.
          </h2>
          <p className="text-base text-lab-muted text-pretty leading-relaxed">
            Traditional cleansers over-strip sebum, triggering rebound oiliness. LUMORA targets
            pore-level debris and urban pollution while preserving natural hydration—designed
            equally for men and women aged 15–30.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHY_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="bg-lab-card border border-lab-border rounded-xl p-5 hover:border-glacier/50 transition-colors"
              >
                <p className="font-tech-display font-bold text-lab-ink">{item.title}</p>
                <p className="text-sm text-lab-muted mt-1">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
