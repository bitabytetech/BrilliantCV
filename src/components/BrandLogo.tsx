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
    sm: 'h-10 sm:h-11 w-auto',
    md: 'h-12 sm:h-14 md:h-16 w-auto',
    lg: 'h-14 sm:h-16 md:h-[72px] w-auto',
  };

  const iconSizes = {
    sm: 'w-10 h-10',
    md: 'w-11 h-11',
    lg: 'w-12 h-12',
  };

  const darkWrapper =
    variant === 'dark' ? 'bg-white rounded-2xl px-4 py-2 shadow-md' : '';

  return (
    <span className={`inline-flex items-center select-none ${darkWrapper} ${className}`}>
      {compactOnMobile && (
        <Image
          src="/logo-icon.png"
          alt="BrilliantCV — A BitaByte Product"
          width={256}
          height={256}
          quality={100}
          priority
          className={`sm:hidden ${iconSizes[size]} object-contain rounded-lg`}
        />
      )}
      <Image
        src="/logo-full.png"
        alt="BrilliantCV Resume Builder — A BitaByte Product"
        width={2000}
        height={666}
        quality={100}
        priority
        className={`${compactOnMobile ? 'hidden sm:block' : 'block'} ${heightClasses[size]} object-contain`}
      />
    </span>
  );
}
