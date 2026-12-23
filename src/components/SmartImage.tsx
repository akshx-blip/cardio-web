import React, { useState } from 'react';
import { HeartPulse } from 'lucide-react';

interface SmartImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackInitials?: string;
  priority?: boolean;
}

/**
 * Renders imagery with a serene botanical cream/celadon fallback if an image is missing or fails to load.
 */
export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackInitials,
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-celadon via-linen to-ivory text-eucalyptus ${className}`}
        role="img"
        aria-label={alt}
      >
        {fallbackInitials ? (
          <span className="font-display text-4xl font-semibold tracking-wide text-eucalyptus/90 sm:text-5xl">
            {fallbackInitials}
          </span>
        ) : (
          <HeartPulse className="h-9 w-9 text-eucalyptus/65" strokeWidth={1.5} />
        )}
        {fallbackLabel ? (
          <span className="mt-2 px-4 text-center text-xs font-medium tracking-wide text-slate-green">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
