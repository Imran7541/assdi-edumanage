'use client';

import React from 'react';

interface ProfessionalQrCodeProps {
  className?: string;
  size?: number | string;
}

export const ProfessionalQrCode: React.FC<ProfessionalQrCodeProps> = ({
  className = 'w-full h-full',
}) => {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="#09090B"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
    >
      {/* Crisp White Canvas */}
      <rect width="120" height="120" fill="#FFFFFF" rx="8" />

      {/* ========================================================= */}
      {/* 1. TOP-LEFT FINDER PATTERN (7x7 with 3x3 Solid Core)     */}
      {/* ========================================================= */}
      <rect x="10" y="10" width="28" height="28" fill="#09090B" rx="3" />
      <rect x="14" y="14" width="20" height="20" fill="#FFFFFF" rx="2" />
      <rect x="18" y="18" width="12" height="12" fill="#09090B" rx="1.5" />

      {/* ========================================================= */}
      {/* 2. TOP-RIGHT FINDER PATTERN                               */}
      {/* ========================================================= */}
      <rect x="82" y="10" width="28" height="28" fill="#09090B" rx="3" />
      <rect x="86" y="14" width="20" height="20" fill="#FFFFFF" rx="2" />
      <rect x="90" y="18" width="12" height="12" fill="#09090B" rx="1.5" />

      {/* ========================================================= */}
      {/* 3. BOTTOM-LEFT FINDER PATTERN                            */}
      {/* ========================================================= */}
      <rect x="10" y="82" width="28" height="28" fill="#09090B" rx="3" />
      <rect x="14" y="86" width="20" height="20" fill="#FFFFFF" rx="2" />
      <rect x="18" y="90" width="12" height="12" fill="#09090B" rx="1.5" />

      {/* ========================================================= */}
      {/* 4. TIMING TRACKS (Connecting Finders)                     */}
      {/* ========================================================= */}
      {/* Horizontal Timing */}
      <rect x="42" y="14" width="4" height="4" />
      <rect x="50" y="14" width="4" height="4" />
      <rect x="58" y="14" width="4" height="4" />
      <rect x="66" y="14" width="4" height="4" />
      <rect x="74" y="14" width="4" height="4" />

      {/* Vertical Timing */}
      <rect x="14" y="42" width="4" height="4" />
      <rect x="14" y="50" width="4" height="4" />
      <rect x="14" y="58" width="4" height="4" />
      <rect x="14" y="66" width="4" height="4" />
      <rect x="14" y="74" width="4" height="4" />

      {/* ========================================================= */}
      {/* 5. ALIGNMENT PATTERN (Bottom-Right)                       */}
      {/* ========================================================= */}
      <rect x="78" y="78" width="20" height="20" fill="#09090B" rx="2" />
      <rect x="82" y="82" width="12" height="12" fill="#FFFFFF" rx="1" />
      <rect x="86" y="86" width="4" height="4" fill="#09090B" />

      {/* ========================================================= */}
      {/* 6. AUTHENTIC HIGH-DENSITY BLACK QR DATA MODULES           */}
      {/* ========================================================= */}
      {/* Upper Center Data */}
      <rect x="42" y="22" width="8" height="4" />
      <rect x="54" y="22" width="4" height="8" />
      <rect x="62" y="22" width="8" height="4" />
      <rect x="74" y="22" width="4" height="4" />
      
      <rect x="42" y="30" width="4" height="8" />
      <rect x="50" y="34" width="8" height="4" />
      <rect x="62" y="30" width="4" height="8" />
      <rect x="70" y="34" width="8" height="4" />

      {/* Mid Left Data */}
      <rect x="22" y="42" width="4" height="8" />
      <rect x="30" y="42" width="8" height="4" />
      <rect x="22" y="54" width="8" height="4" />
      <rect x="34" y="50" width="4" height="8" />
      <rect x="22" y="66" width="4" height="8" />
      <rect x="30" y="70" width="8" height="4" />

      {/* Central Matrix */}
      <rect x="42" y="42" width="8" height="8" />
      <rect x="54" y="42" width="4" height="4" />
      <rect x="62" y="42" width="8" height="4" />
      <rect x="74" y="42" width="4" height="8" />

      <rect x="50" y="50" width="8" height="4" />
      <rect x="62" y="50" width="8" height="8" />
      <rect x="42" y="58" width="4" height="8" />
      <rect x="50" y="58" width="8" height="4" />
      <rect x="74" y="54" width="4" height="4" />

      <rect x="42" y="70" width="8" height="4" />
      <rect x="54" y="66" width="4" height="8" />
      <rect x="62" y="70" width="8" height="4" />
      <rect x="74" y="66" width="4" height="8" />

      {/* Mid Right Data */}
      <rect x="82" y="42" width="8" height="4" />
      <rect x="94" y="42" width="8" height="4" />
      <rect x="106" y="42" width="4" height="8" />
      <rect x="86" y="50" width="4" height="8" />
      <rect x="94" y="54" width="8" height="4" />
      <rect x="106" y="54" width="4" height="8" />
      <rect x="82" y="66" width="8" height="4" />
      <rect x="94" y="62" width="4" height="8" />
      <rect x="102" y="66" width="8" height="4" />

      {/* Lower Center & Bottom Tracks */}
      <rect x="42" y="82" width="4" height="8" />
      <rect x="50" y="86" width="8" height="4" />
      <rect x="62" y="82" width="8" height="4" />
      <rect x="42" y="94" width="8" height="4" />
      <rect x="54" y="94" width="4" height="8" />
      <rect x="62" y="98" width="8" height="4" />
      <rect x="46" y="106" width="8" height="4" />
      <rect x="58" y="106" width="4" height="4" />
      <rect x="66" y="102" width="4" height="8" />

      {/* Bottom Right Edge Data */}
      <rect x="102" y="78" width="8" height="4" />
      <rect x="106" y="86" width="4" height="8" />
      <rect x="82" y="102" width="8" height="4" />
      <rect x="94" y="102" width="8" height="4" />
      <rect x="106" y="98" width="4" height="8" />
    </svg>
  );
};
