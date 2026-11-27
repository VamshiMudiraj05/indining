import React from 'react';

/**
 * InDining & Co. Brand Logo Component
 * Preserves original proportions, golden/amber appearance, fork emblem,
 * and tagline 'WHERE MEMORIES BEGIN' without distortion or recoloring.
 */
export default function Logo({ size = 'md', className = '', link = true }) {
  const sizeClasses = {
    sm: 'h-9 md:h-10 w-auto',
    md: 'h-11 md:h-14 w-auto',
    lg: 'h-16 md:h-20 w-auto',
    xl: 'h-24 md:h-32 w-auto',
  };

  const imageElement = (
    <div className={`inline-flex items-center group ${className}`}>
      <img
        src="/logo.png"
        alt="InDining & Co. — Where Memories Begin"
        className={`${sizeClasses[size] || sizeClasses.md} object-contain transition-transform duration-300 group-hover:scale-[1.02] filter drop-shadow-[0_2px_12px_rgba(245,168,0,0.2)]`}
        loading="eager"
      />
    </div>
  );

  if (link) {
    return (
      <a href="#home" aria-label="InDining & Co. Home" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD300] rounded-lg">
        {imageElement}
      </a>
    );
  }

  return imageElement;
}

