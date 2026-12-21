import { useState } from 'react';
import { FlaskConical, User } from 'lucide-react';

interface LabImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackVariant?: 'product' | 'avatar';
  loading?: 'eager' | 'lazy';
}

export function LabImage({
  src,
  alt,
  className = '',
  fallbackVariant = 'product',
  loading = 'lazy',
}: LabImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-lab-card via-lab-surface to-glacier-dark/50 text-lab-muted select-none ${className}`}
      >
        {fallbackVariant === 'avatar' ? (
          <User className="h-5 w-5 text-glacier" aria-hidden="true" />
        ) : (
          <div className="flex flex-col items-center gap-2 px-4 text-center">
            <FlaskConical className="h-8 w-8 text-glacier" aria-hidden="true" />
            <span className="font-tech-mono text-xs text-lab-muted">{alt}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
