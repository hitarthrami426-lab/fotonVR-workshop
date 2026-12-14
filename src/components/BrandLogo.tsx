import { useState } from 'react';
import { workshopData } from '../data/workshopData';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * BrandLogo
 * Renders the exact original fotonVR logo from `workshopData.company.logoPath`
 * (`/assets/logo/fotonvr-logo.png`) when `workshopData.company.logoUploaded` is true.
 *
 * Until the original logo file is uploaded, renders a cleanly proportioned
 * placeholder preserving lowercase orange "foton", dark "VR" block, and
 * registered trademark symbol — with NO blue background or blue box.
 */
export function BrandLogo({ className = '', size = 'md' }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const sizeClasses = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-12',
  }[size];

  const textSizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
  }[size];

  if (workshopData.company.logoUploaded && !imgFailed) {
    return (
      <span className={`inline-flex items-center select-none ${className}`}>
        <img
          src={workshopData.company.logoPath}
          alt="fotonVR Official Logo"
          className={`${sizeClasses} w-auto object-contain bg-transparent`}
          onError={() => setImgFailed(true)}
        />
      </span>
    );
  }

  // Replaceable placeholder until /public/assets/logo/fotonvr-logo.png is placed
  return (
    <span
      className={`inline-flex items-center gap-0.5 select-none bg-transparent ${className}`}
      title="Replaceable fotonVR logo slot: /public/assets/logo/fotonvr-logo.png"
    >
      <span
        className={`font-display font-bold tracking-tight lowercase leading-none text-[#FF782E] ${textSizes}`}
      >
        foton
      </span>
      <span
        className={`inline-flex items-center justify-center rounded-[5px] bg-[#11151C] border border-white/25 px-1.5 py-0.5 font-display font-extrabold tracking-tight leading-none text-[#F8FAFC] ${
          size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-base'
        }`}
      >
        VR
      </span>
      <sup className="text-[10px] font-semibold text-[#F8FAFC]/75 -ml-0.5 -top-2 relative">®</sup>
    </span>
  );
}
