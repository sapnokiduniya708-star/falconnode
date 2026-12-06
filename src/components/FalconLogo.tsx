import React from 'react';

export const FalconLogo: React.FC<{ className?: string; size?: number }> = ({ className = "w-8 h-8", size = 32 }) => {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="falconGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#3984E8" />
            <stop offset="100%" stop-color="#7958D6" />
          </linearGradient>
          <linearGradient id="coreGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#36D9FF" />
            <stop offset="100%" stop-color="#3984E8" />
          </linearGradient>
        </defs>
        {/* Background rounded card */}
        <rect width="36" height="36" rx="10" fill="#111C30" stroke="#26344B" strokeWidth="1" />
        
        {/* Falcon Wings / Processor Grid Emblem */}
        <path d="M9 12L18 7L27 12V24L18 29L9 24V12Z" fill="url(#falconGrad)" fillOpacity="0.15" stroke="url(#falconGrad)" strokeWidth="2" strokeLinejoin="round" />
        <path d="M18 7V29" stroke="url(#falconGrad)" strokeWidth="1.5" strokeDasharray="2 2" />
        
        {/* Central Server Core Node */}
        <rect x="14" y="14" width="8" height="8" rx="2" fill="url(#coreGlow)" />
        <circle cx="18" cy="18" r="2" fill="#080D18" />
      </svg>
    </div>
  );
};
