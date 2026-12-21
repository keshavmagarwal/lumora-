import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { RevealSection } from './RevealSection';

interface SavedInquiry {
  name: string;
  email: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'lumora_inquiries';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please fill in your name, email, and inquiry.');
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');

    const entry: SavedInquiry = {
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
      submittedAt: new Date().toISOString(),
    };

    try {
      const existingRaw = window.localStorage.getItem(STORAGE_KEY);
      const existing: SavedInquiry[] = existingRaw ? JSON.parse(existingRaw) : [];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, entry]));
    } catch {
      // Ignore storage quota or privacy-mode errors so form confirmation still works.
    }

    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <RevealSection
      id="contact"
      className="bg-lab-surface py-20 px-6 border-t border-lab-border"
    >
      <div className="max-w-3xl mx-auto bg-lab-card border border-lab-border rounded-2xl p-8">
        <span className="font-tech-mono text-xs uppercase tracking-widest text-glacier">
          CONTACT
        </span>
        <h2 className="font-tech-display text-3xl font-bold mt-2">
          Connect with LUMORA Lab
        </h2>
        <p className="text-sm text-lab-muted mt-1 mb-6">
          Email{' '}
          <a
            href="mailto:hello@lumora.skin"
            className="text-glacier hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-glacier rounded"
          >
            hello@lumora.skin
          </a>{' '}
          or send an inquiry below.
        </p>

        <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-tech-mono uppercase text-lab-muted">Name</span>
            <input
              type="text"
              name="name"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (submitted) setSubmitted(false);
                if (error) setError('');
              }}
              placeholder="Vikram Rao"
              className="rounded-lg border border-lab-border bg-lab-bg px-4 py-3 text-sm text-lab-ink placeholder:text-lab-muted/50 focus:border-glacier focus:outline-none focus-visible:ring-2 focus-visible:ring-glacier"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-tech-mono uppercase text-lab-muted">Email</span>
            <input
              type="email"
              name="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (submitted) setSubmitted(false);
                if (error) setError('');
              }}
              placeholder="vikram@domain.com"
              className="rounded-lg border border-lab-border bg-lab-bg px-4 py-3 text-sm text-lab-ink placeholder:text-lab-muted/50 focus:border-glacier focus:outline-none focus-visible:ring-2 focus-visible:ring-glacier"
            />
          </label>

          <label className="flex flex-col gap-1.5 sm:col-span-2">
            <span className="text-xs font-tech-mono uppercase text-lab-muted">Inquiry</span>
            <textarea
              name="inquiry"
              rows={3}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (submitted) setSubmitted(false);
                if (error) setError('');
              }}
              placeholder="Your question..."
              className="rounded-lg border border-lab-border bg-lab-bg px-4 py-3 text-sm text-lab-ink placeholder:text-lab-muted/50 focus:border-glacier focus:outline-none focus-visible:ring-2 focus-visible:ring-glacier resize-y"
            />
          </label>

          {error && (
            <p
              role="alert"
              className="sm:col-span-2 font-tech-mono text-xs text-rose-300"
            >
              {error}
            </p>
          )}

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="submit"
              className="rounded-lg bg-glacier text-glacier-dark px-7 py-3 font-tech-display text-sm font-bold uppercase tracking-wider hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-glacier focus-visible:ring-offset-2 focus-visible:ring-offset-lab-card cursor-pointer"
            >
              Send Inquiry
            </button>

            {submitted && (
              <span
                role="status"
                aria-live="polite"
                className="inline-flex items-center gap-2 font-tech-mono text-xs text-glacier"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>TRANSMITTED // WE WILL REPLY SOON.</span>
              </span>
            )}
          </div>
        </form>
      </div>
    </RevealSection>
  );
}
