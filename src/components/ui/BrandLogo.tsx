import { useState } from 'react';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
}

export function BrandLogo({ variant = 'footer' }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);
  const sizeClass = variant === 'header' ? 'h-14 w-auto md:h-16' : 'h-20 w-auto';

  if (failed) {
    return (
      <span
        className={`${sizeClass} flex shrink-0 items-center text-sm font-bold uppercase tracking-wide text-[#263D62]`}
      >
        Silk Road Connect TOO
      </span>
    );
  }

  return (
    <img
      src="/images/logo5-transparent.png"
      alt="Silk Road Connect TOO — Together open opportunities"
      className={`${sizeClass} shrink-0 object-contain`}
      onError={() => setFailed(true)}
    />
  );
}
