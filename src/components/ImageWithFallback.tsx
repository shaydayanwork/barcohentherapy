import { useState } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  loading = 'eager',
  fallbackLabel,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#e7dfcf] text-[#586b54] border border-[#d9cfbd] ${className}`}
      >
        <svg
          className="w-12 h-12 opacity-60 mb-3"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="38" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="60" cy="60" r="22" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M60 18 C72 34, 72 48, 60 56 C48 48, 48 34, 60 18 Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M60 102 C72 86, 72 72, 60 64 C48 72, 48 86, 60 102 Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
        {fallbackLabel && (
          <span className="text-sm text-[#5f5a4e]">{fallbackLabel}</span>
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
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
