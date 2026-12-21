import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, HERO_METRICS } from '../data/lumora';
import { LabImage } from './LabImage';

export function HeroSection() {
  return (
    <section id="hero" className="py-16 md:py-24 px-6 border-b border-lab-border">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col items-start gap-6">
          <span className="font-tech-mono text-xs uppercase tracking-widest text-glacier bg-glacier-dark/60 border border-glacier/30 px-3 py-1.5 rounded-md">
            FORMULA 01 // UNISEX FACE WASH
          </span>

          <h1 className="font-tech-display text-5xl md:text-6xl font-bold tracking-tight text-lab-ink text-balance leading-none">
            REVEAL YOUR GLOW
          </h1>

          <p className="font-tech-display text-xl text-glacier">
            Healthy Skin Starts Here.
          </p>

          <p className="text-base text-lab-muted max-w-prose text-pretty leading-relaxed">
            Precision daily cleansing engineered for men and women aged 15–30. Clears urban
            particulate matter, regulates excess oil, and fortifies your moisture barrier.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#why-lumora"
              className="inline-flex items-center gap-2 rounded-lg bg-glacier text-glacier-dark px-7 py-3.5 font-tech-display text-sm font-bold uppercase tracking-wider hover:-translate-y-0.5 transition-transform whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-glacier focus-visible:ring-offset-2 focus-visible:ring-offset-lab-bg"
            >
              <span>DISCOVER LUMORA</span>
              <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </a>

            <span className="font-tech-mono text-sm text-lab-muted border border-lab-border px-4 py-3 rounded-lg tabular-nums whitespace-nowrap">
              ₹400 – ₹800
            </span>
          </div>

          <div className="grid grid-cols-3 gap-4 w-full pt-4 border-t border-lab-border">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label}>
                <p
                  className={`font-tech-mono text-xl font-bold tabular-nums ${
                    metric.accent ? 'text-glacier' : 'text-lab-ink'
                  }`}
                >
                  {metric.value}
                </p>
                <p className="text-xs text-lab-muted mt-0.5">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl overflow-hidden border border-lab-border bg-lab-surface">
            <LabImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              loading="eager"
              className="w-full h-96 md:h-[460px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
