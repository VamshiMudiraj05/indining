import React, { useEffect, useState } from 'react';

export default function ViewportGradients() {
  const [currentBg, setCurrentBg] = useState('#2b1b14');
  const [currentAmbient, setCurrentAmbient] = useState('rgba(255, 211, 0, 0.12)');

  useEffect(() => {
    // Scroll listener to smoothly shift background colors as user scrolls up or down
    const handleScroll = () => {
      const sections = document.querySelectorAll('[data-bg-color]');
      const scrollPos = window.scrollY + window.innerHeight * 0.45;

      let currentSection = null;
      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          currentSection = section;
        }
      });

      if (currentSection) {
        const bg = currentSection.getAttribute('data-bg-color');
        const ambient = currentSection.getAttribute('data-ambient-color');

        if (bg && bg !== currentBg) {
          setCurrentBg(bg);
        }
        if (ambient && ambient !== currentAmbient) {
          setCurrentAmbient(ambient);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Trigger initial state
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentBg, currentAmbient]);

  return (
    /* Dynamic Morphing Background Layer (Scrolls Up & Down smoothly behind content) */
    <div
      className="fixed inset-0 pointer-events-none z-[-1] transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
      style={{
        backgroundColor: currentBg,
        backgroundImage: `radial-gradient(circle at 50% 35%, ${currentAmbient} 0%, transparent 65%)`,
      }}
    />
  );
}
