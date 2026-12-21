import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { PROTOCOL_STEPS } from '../data/lumora';
import { RevealSection } from './RevealSection';

const CLEANSE_SECONDS = 30;

export function ProtocolSection() {
  const [secondsLeft, setSecondsLeft] = useState(CLEANSE_SECONDS);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const handleToggle = () => {
    if (secondsLeft === 0) {
      setSecondsLeft(CLEANSE_SECONDS);
      setRunning(true);
      return;
    }
    setRunning((prev) => !prev);
  };

  const handleReset = () => {
    setRunning(false);
    setSecondsLeft(CLEANSE_SECONDS);
  };

  return (
    <RevealSection id="how-it-works" className="py-20 px-6">
      <div className="max-w-4xl mx-auto flex flex-col gap-10">
        <div>
          <span className="font-tech-mono text-xs uppercase tracking-widest text-glacier">
            HOW IT WORKS
          </span>
          <h2 className="font-tech-display text-3xl md:text-4xl font-bold mt-2">
            Daily AM / PM Protocol
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {PROTOCOL_STEPS.map((item) => {
            const isTimerStep = item.step === '02';
            const isDone = isTimerStep && secondsLeft === 0;
            return (
              <div
                key={item.step}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-lab-card border rounded-xl p-6 transition-colors ${
                  isTimerStep && running
                    ? 'border-glacier/70'
                    : 'border-lab-border hover:border-glacier/40'
                }`}
              >
                <div className="flex items-start gap-5">
                  <span className="font-tech-mono text-lg font-bold text-glacier tabular-nums shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-tech-display text-lg font-bold text-lab-ink">
                      {item.title}
                    </h3>
                    <p className="text-sm text-lab-muted mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {isTimerStep && (
                  <div className="flex items-center gap-2 shrink-0 sm:ml-4 self-start sm:self-center">
                    <button
                      type="button"
                      onClick={handleToggle}
                      className="inline-flex items-center gap-2 rounded-lg bg-lab-bg border border-lab-border px-3.5 py-2 font-tech-mono text-xs text-glacier hover:border-glacier transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-glacier tabular-nums"
                      aria-label={running ? 'Pause 30-second timer' : 'Start 30-second timer'}
                    >
                      {running ? (
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {isDone
                          ? 'DONE'
                          : running
                            ? `${String(secondsLeft).padStart(2, '0')}s`
                            : secondsLeft < CLEANSE_SECONDS
                              ? `RESUME ${String(secondsLeft).padStart(2, '0')}s`
                              : '30s TIMER'}
                      </span>
                    </button>

                    {(running || secondsLeft < CLEANSE_SECONDS) && (
                      <button
                        type="button"
                        onClick={handleReset}
                        aria-label="Reset 30-second timer"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-lab-bg border border-lab-border text-lab-muted hover:text-lab-ink hover:border-glacier transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-glacier"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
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
