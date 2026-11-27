import React from 'react';
import { ArrowRight, Utensils } from 'lucide-react';
import Logo from './Logo';

export default function HomeSection() {
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative bg-[#f6efe6] p-2 lg:p-5 pt-20 lg:pt-24">
      {/* Outer rounded card with background image, dark overlay & grain */}
      <div className="relative overflow-hidden bg-[#3d0012] rounded-2xl lg:rounded-[28px] min-h-[90vh] flex flex-col justify-between pt-20 pb-12 lg:pt-28 lg:pb-16 px-6 sm:px-10 lg:px-14 text-[#f6efe6]">
        
        {/* Background Photography from ui/assets */}
        <div className="absolute inset-0 z-0">
          <img
            src="/ui-assets/asset-028.jpg"
            alt="InDining & Co. Hospitality"
            className="w-full h-full object-cover object-center filter brightness-[0.38] contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3d0012] via-[#3d0012]/75 to-[#3d0012]/40" />
          <div className="grain pointer-events-none" />
        </div>

        {/* Ambient Warm Glow */}
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#ff99d3]/10 rounded-full blur-[140px] pointer-events-none" />

        {/* Content Container */}
        <div className="relative z-10 max-w-4xl space-y-6 sm:space-y-8 my-auto">
          
          {/* Trust Rating Badge inspired by ui/index.html */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-[#ffc5e6]/25 bg-[#2a0d10]/60 backdrop-blur-sm">
            <span className="flex gap-1 text-[#FFD300]" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="13" height="13" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 1.3 L12.6 7.5 L19.3 8.1 L14.2 12.6 L15.7 19.2 L10 15.7 L4.3 19.2 L5.8 12.6 L0.7 8.1 L7.4 7.5 Z" />
                </svg>
              ))}
            </span>
            <span className="eyebrow text-[#f6efe6]/90 text-[10px] tracking-widest">
              Institutional Dining Excellence · Hyderabad
            </span>
          </div>

          {/* Monumental Headline using Dazzle font with stroke & fill */}
          <h1 className="font-display text-[#f6efe6] text-stroke uppercase tracking-normal leading-[1.08] text-4xl sm:text-6xl md:text-7xl">
            Where Memories Begin.<br />
            <strong className="display-fill text-[#f6efe6]">Managed Dining Excellence.</strong>
          </h1>

          {/* Tagline & Brief Intro */}
          <p className="font-body text-[#f6efe6]/90 text-lg sm:text-2xl leading-relaxed max-w-2xl font-normal">
            InDining & Co. provides turnkey cafeteria management and institutional food operations for corporate tech parks, universities, and commercial complexes.
          </p>

          {/* Clear Purpose Overview */}
          <p className="font-body text-[#ffc5e6]/80 text-sm sm:text-base leading-relaxed max-w-xl">
            We transform corporate cafeterias into hygienic, vibrant culinary spaces that nourish employee well-being and fuel everyday productivity.
          </p>

          {/* CTA Buttons in ui/ style */}
          <div className="pt-2 flex flex-wrap items-center gap-5 sm:gap-8">
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, 'contact')}
              className="btn-rose"
            >
              <span>Connect With Us</span>
              <span className="text-base">→</span>
            </a>

            <a
              href="#about"
              onClick={(e) => handleScrollTo(e, 'about')}
              className="eyebrow text-[#f6efe6]/80 hover:text-[#f6efe6] transition-colors border-b border-[#f6efe6]/30 hover:border-[#f6efe6] pb-1 cursor-pointer"
            >
              Learn What We Do
            </a>
          </div>

        </div>

        {/* Rotating Circular Badge at bottom right inspired by ui/index.html */}
        <a
          href="#about"
          onClick={(e) => handleScrollTo(e, 'about')}
          aria-label="Scroll to discover more"
          className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 w-28 h-28 sm:w-36 sm:h-36 z-20 group transition-transform duration-700 hover:scale-105 hidden sm:block"
        >
          {/* Rotating Text Path */}
          <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full animate-spin-slow">
            <defs>
              <path
                id="hero-circ"
                d="M 100,100 m -72,0 a 72,72 0 1,1 144,0 a 72,72 0 1,1 -144,0"
              />
            </defs>
            <text
              fontFamily="Inter, sans-serif"
              fontWeight="600"
              fontSize="10.5"
              letterSpacing="3.5"
              className="fill-[#f6efe6]/75 uppercase group-hover:fill-white transition-colors"
            >
              <textPath href="#hero-circ" startOffset="0">
                INDINING · WHERE MEMORIES BEGIN · SINCE 2024 · 
              </textPath>
            </text>
          </svg>

          {/* Center Emblem */}
          <div className="absolute inset-0 grid place-items-center text-[#ff99d3] group-hover:scale-110 transition-transform duration-300">
            <Utensils className="w-6 h-6 stroke-[1.8]" />
          </div>
        </a>

      </div>
    </section>
  );
}
