import React from 'react';
import Image from 'next/image';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compactOnMobile?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandLogo({
  variant = 'light',
  compactOnMobile = false,
  size = 'md',
  className = '',
}: BrandLogoProps) {
  const heightClasses = {
    sm: 'h-8 w-auto',
    md: 'h-10 sm:h-11 w-auto',
    lg: 'h-12 sm:h-14 w-auto',
  };

  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
  };

  const darkWrapper =
    variant === 'dark' ? 'bg-white rounded-xl px-3 py-1.5 shadow-sm' : '';

  return (
    <span className={`inline-flex items-center select-none ${darkWrapper} ${className}`}>
      {compactOnMobile && (
        <Image
          src="/logo-icon.png"
          alt="BrilliantCV — A BitaByte Product"
          width={64}
          height={64}
          priority
          className={`sm:hidden ${iconSizes[size]} object-contain rounded-lg`}
        />
      )}
      <Image
        src="/logo-full.png"
        alt="BrilliantCV Resume Builder — A BitaByte Product"
        width={1200}
        height={400}
        priority
        className={`${compactOnMobile ? 'hidden sm:block' : 'block'} ${heightClasses[size]} object-contain`}
      />
    </span>
  );
}
