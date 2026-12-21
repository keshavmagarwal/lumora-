import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/lumora';
import { RevealSection } from './RevealSection';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <RevealSection id="faq" className="py-20 px-6">
      <div className="max-w-3xl mx-auto flex flex-col gap-8">
        <div className="text-center">
          <span className="font-tech-mono text-xs uppercase tracking-widest text-glacier">
            FAQ
          </span>
          <h2 className="font-tech-display text-3xl md:text-4xl font-bold mt-2">
            Technical &amp; Usage Questions
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const buttonId = `faq-button-${faq.id}`;
            return (
              <div
                key={faq.id}
                className={`bg-lab-card border rounded-xl overflow-hidden transition-colors ${
                  isOpen ? 'border-glacier/50' : 'border-lab-border'
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(faq.id)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left font-tech-display font-medium text-lab-ink hover:text-glacier transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-glacier"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-glacier shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 pb-5 text-sm text-lab-muted leading-relaxed"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
