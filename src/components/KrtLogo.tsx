import React from 'react';
import { KRT_ASSETS } from '../data/krtData';

interface KrtLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export const KrtLogo: React.FC<KrtLogoProps> = ({
  className = '',
  size = 'md',
  showText = false,
}) => {
  const sizeMap = {
    sm: 'h-10 sm:h-11 w-auto',
    md: 'h-12 sm:h-14 w-auto',
    lg: 'h-16 sm:h-20 w-auto',
    xl: 'h-24 sm:h-28 w-auto',
  };

  return (
    <div className={`flex items-center select-none ${className}`}>
      <img
        src={KRT_ASSETS.teamLogo}
        alt="Kombuca Racing Team Logo"
        className={`object-contain max-w-full filter drop-shadow-[0_0_12px_rgba(16,185,129,0.25)] transition-transform duration-200 group-hover:scale-105 ${sizeMap[size]}`}
        referrerPolicy="no-referrer"
      />

      {showText && (
        <div className="flex flex-col leading-none ml-3.5">
          <span className="font-racing font-bold tracking-wider italic uppercase text-white transition-colors group-hover:text-emerald-400 text-lg">
            KOMBUCA <span className="text-emerald-400">RACING</span>
          </span>
          <span className="font-mono font-medium tracking-[0.22em] uppercase text-zinc-400 mt-1 text-[10px]">
            TEAM <span className="text-emerald-500 font-bold">•</span> #948
          </span>
        </div>
      )}
    </div>
  );
};
