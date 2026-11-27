import { useState } from 'react';

interface ResponsiveImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ResponsiveImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
}: ResponsiveImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <svg
        role="img"
        aria-label={alt}
        viewBox="0 0 800 500"
        className={`${className} bg-[#e2dec7]`}
      >
        <path d="M0 450 220 120 390 340 560 80 800 450" fill="#65734B" />
        <path d="m490 180 70-100 70 100-70-35Z" fill="#FAF6EC" />
      </svg>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

