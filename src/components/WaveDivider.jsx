import React from 'react';

/**
 * Organic wave divider inspired by ui/index.html
 * Transitions smoothly between cream (#f6efe6) and burgundy (#63001e / #3d0012)
 */
export default function WaveDivider({
  topBg = 'bg-[#f6efe6]',
  fillColor = '#63001e',
  inverted = false,
  className = '',
}) {
  return (
    <div
      className={`wave-divider ${topBg} -mb-px -mt-px relative z-20 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className={`w-full block ${inverted ? 'rotate-180' : ''}`}
      >
        <path
          d="M0 0 C 240 110, 480 110, 720 60 C 960 10, 1200 10, 1440 80 L 1440 140 L 0 140 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
}
