import React, { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-light-surface-container text-light-on-surface-variant p-6 text-center ${className}`}
      >
        <div className="w-8 h-px bg-light-outline mb-3" />
        <span className="font-headline text-title-lg text-light-on-surface max-w-[200px]">
          {alt}
        </span>
        <span className="font-mono text-mono-sm text-light-on-surface-variant mt-1">
          Maren Atelier
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
