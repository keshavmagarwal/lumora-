import { useEffect, useState } from 'react';
import { BenefitsSection } from './components/BenefitsSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IngredientsSection } from './components/IngredientsSection';
import { ProtocolSection } from './components/ProtocolSection';
import { ReviewsSection } from './components/ReviewsSection';
import { WhySection } from './components/WhySection';
import { NAV_LINKS } from './data/lumora';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const sectionIds = ['hero', ...NAV_LINKS.map((link) => link.id), 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-lab-bg text-lab-ink">
      <Header activeSection={activeSection} />

      <main className="flex-1">
        <HeroSection />
        <WhySection />
        <BenefitsSection />
        <IngredientsSection />
        <ProtocolSection />
        <ReviewsSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
