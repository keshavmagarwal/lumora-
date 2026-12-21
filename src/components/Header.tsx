import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/lumora';

interface HeaderProps {
  activeSection: string;
}

export function Header({ activeSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-lab-bg/95 backdrop-blur-sm border-b border-lab-border">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between gap-6">
        <a
          href="#hero"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-glacier rounded-lg"
        >
          <span className="w-8 h-8 rounded-lg bg-glacier text-glacier-dark flex items-center justify-center font-tech-mono font-bold text-sm">
            L
          </span>
          <span className="font-tech-display text-xl font-bold tracking-wider text-lab-ink">
            LUMORA
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-glacier rounded px-1 py-0.5 ${
                  isActive ? 'text-glacier font-medium' : 'text-lab-muted hover:text-glacier'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-lab-card border border-lab-border px-4 py-2 text-sm font-medium text-glacier hover:bg-glacier hover:text-glacier-dark transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-glacier"
          >
            Contact Lab
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-lab-card border border-lab-border text-lab-ink hover:border-glacier hover:text-glacier transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-glacier"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-lab-border bg-lab-surface px-6 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-lab-card text-glacier'
                    : 'text-lab-muted hover:bg-lab-card hover:text-lab-ink'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-glacier text-glacier-dark px-4 py-2.5 text-sm font-tech-display font-bold uppercase tracking-wider hover:opacity-90 transition-opacity sm:hidden"
          >
            Contact Lab
          </a>
        </nav>
      )}
    </header>
  );
}
