'use client';

import React from 'react';

interface AsSunnahLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showCard?: boolean;
  className?: string;
}

export const AsSunnahLogo: React.FC<AsSunnahLogoProps> = ({
  size = 'md',
  showCard = true,
  className = '',
}) => {
  const heightClass = size === 'sm' ? 'h-12' : size === 'lg' ? 'h-24' : 'h-16';

  const logoImg = (
    <img
      src="/assdi-logo.png"
      alt="AS-SUNNAH Skill Development Institute"
      className={`${heightClass} w-auto object-contain mx-auto transition-transform`}
    />
  );

  if (showCard) {
    return (
      <div className={`bg-white rounded-2xl p-3 shadow-xs border border-slate-100 flex items-center justify-center w-full ${className}`}>
        {logoImg}
      </div>
    );
  }

  return <div className={`flex items-center justify-center ${className}`}>{logoImg}</div>;
};
