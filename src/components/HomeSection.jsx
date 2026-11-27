import React from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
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
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#231B16]"
    >
      {/* Background Photography & Warm Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/ui-assets/asset-025.jpg"
          alt="InDining & Co. Food Services"
          className="w-full h-full object-cover object-center filter brightness-[0.38] contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#231B16] via-[#231B16]/80 to-[#231B16]/60" />
      </div>

      {/* Ambient Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#FFD300]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
        {/* Brand Logo & Name */}
        <div className="flex justify-center">
          <Logo size="lg" link={false} />
        </div>

        {/* Tagline */}
        <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-feature text-[#FFD300] font-bold">
          Where Memories Begin.
        </p>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-headline text-[#FCF3ED] leading-[1.08] tracking-tight">
          Thoughtfully Managed Dining Spaces & Quality Food Services.
        </h1>

        {/* Brief Introduction & Overview of Purpose */}
        <p className="text-base sm:text-xl text-[#EDD1BD]/90 font-light leading-relaxed max-w-2xl mx-auto">
          InDining & Co. provides turnkey cafeteria and institutional food management for corporate offices, IT parks, and universities. We transform dining halls into clean, welcoming community spaces that nourish daily productivity.
        </p>

        {/* Call-to-Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, 'contact')}
            className="btn-delta-yellow w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-xs shadow-lg cursor-pointer"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </a>

          <a
            href="#about"
            onClick={(e) => handleScrollTo(e, 'about')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#35221A] hover:border-[#FFD300] bg-[#181818]/80 text-[#FCF3ED] px-7 py-3.5 rounded-full text-xs font-feature font-bold uppercase tracking-wider transition-all cursor-pointer"
          >
            <span>Learn What We Do</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#FFD300]" />
          </a>
        </div>
      </div>
    </section>
  );
}
