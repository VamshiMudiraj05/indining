import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { IMAGES } from '../data/assets';

export default function CtaBanner({
  badge = 'Institutional Collaboration',
  title = "Ready to Transform Your Campus Dining Culture?",
  subtitle = 'Partner with InDining & Co. to deliver seamless, hygienic, and cherished dining destinations for your employees or students.',
  primaryCtaText = 'Initiate Institutional Partnership',
  primaryCtaLink = '/contact?type=partner',
  secondaryCtaText = 'Explore Dining Solutions',
  secondaryCtaLink = '/solutions',
}) {
  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#231b16]">
      <div className="max-w-7xl mx-auto relative rounded-3xl overflow-hidden border border-[#35221a] bg-[#181818] shadow-2xl">
        {/* Background Image with Dark Chocolate Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.heroSecondary}
            alt="InDining Hospitality Experience"
            className="w-full h-full object-cover object-center opacity-25 filter brightness-75 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#181818] via-[#231b16]/90 to-[#181818]/95" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />
        </div>

        {/* Content Box */}
        <div className="relative z-10 px-6 sm:px-14 py-16 sm:py-24 max-w-4xl">
          <div className="inline-block px-4 py-1.5 text-xs font-feature font-bold rounded-full bg-[#231b16] text-[#ffd300] border border-[#ffd300]/40 mb-6 shadow-md">
            {badge}
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-headline text-[#fcf3ed] leading-tight mb-6">
            {title}
          </h2>

          <p className="text-base sm:text-lg text-[#edd1bd]/90 font-light leading-relaxed mb-10 max-w-2xl">
            {subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-12">
            <Link
              to={primaryCtaLink}
              className="btn-delta-yellow inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-xs shadow-xl"
            >
              <span>{primaryCtaText}</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </Link>

            <Link
              to={secondaryCtaLink}
              className="inline-flex items-center gap-2 border border-[#35221a] hover:border-[#ffd300] bg-[#231b16]/80 hover:bg-[#231b16] text-[#f8eae0] px-8 py-4 rounded-full text-xs font-feature font-bold uppercase tracking-wider transition-all duration-300"
            >
              <span>{secondaryCtaText}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-[#35221a]/80 text-xs text-[#e3c1ad]">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#ffd300] shrink-0" />
              <span>Dedicated Onsite Leadership</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#ffd300] shrink-0" />
              <span>Full Regulatory & HACCP Audit</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#ffd300] shrink-0" />
              <span>Customized Cuisine Architecture</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
