import { Droplet, Droplets, Shield, ShieldCheck, Sparkles, Sun } from 'lucide-react';
import { BENEFITS, type BenefitItem } from '../data/lumora';
import { RevealSection } from './RevealSection';

function BenefitIcon({ icon }: { icon: BenefitItem['icon'] }) {
  const iconClass = 'w-[26px] h-[26px] text-glacier shrink-0';
  switch (icon) {
    case 'droplets':
      return <Droplets className={iconClass} aria-hidden="true" />;
    case 'droplet':
      return <Droplet className={iconClass} aria-hidden="true" />;
    case 'sun':
      return <Sun className={iconClass} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <Shield className={iconClass} aria-hidden="true" />;
  }
}

export function BenefitsSection() {
  return (
    <RevealSection id="benefits" className="py-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <div className="flex flex-col gap-2">
          <span className="font-tech-mono text-xs uppercase tracking-widest text-glacier">
            CORE EFFICACY
          </span>
          <h2 className="font-tech-display text-3xl md:text-4xl font-bold text-balance">
            Six targeted actions in one cleanser.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {BENEFITS.map((benefit) => (
            <article
              key={benefit.id}
              className="bg-lab-card border border-lab-border rounded-xl p-6 hover:border-glacier/60 transition-colors flex flex-col gap-3 h-full"
            >
              <BenefitIcon icon={benefit.icon} />
              <h3 className="font-tech-display text-xl font-bold text-lab-ink">{benefit.title}</h3>
              <p className="text-sm text-lab-muted leading-relaxed">{benefit.description}</p>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
