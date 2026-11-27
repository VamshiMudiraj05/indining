import React from 'react';
import { Eye, Target, CheckCircle2 } from 'lucide-react';

export default function VisionMissionSection() {
  return (
    <section id="vision-mission" className="relative bg-gradient-to-b from-[#63001e] to-[#3d0012] text-[#f6efe6] py-24 lg:py-32 isolate overflow-hidden">
      {/* Pattern & Paper Grain Overlay from ui/assets */}
      <div className="grain pointer-events-none opacity-30" />
      <div className="bg-pattern pointer-events-none absolute inset-0 opacity-[0.04]" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-12 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="eyebrow text-[#ffc5e6]/80 eyebrow-dash inline-flex items-center justify-center">
            Guiding Principles
          </span>
          <h2 className="font-display text-[#f6efe6] text-stroke uppercase tracking-normal leading-[1.1] text-4xl sm:text-5xl lg:text-6xl">
            Our Vision & <strong className="display-fill">Mission.</strong>
          </h2>
          <p className="font-body text-[#f6efe6]/85 text-base sm:text-lg">
            Our guiding purpose and everyday commitment to the corporate and academic communities we serve.
          </p>
        </div>

        {/* Side-by-Side Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Vision Card */}
          <div className="rounded-[28px] p-8 sm:p-10 bg-[#3d0012]/80 border-2 border-[#ffc5e6]/25 backdrop-blur-md flex flex-col justify-between space-y-6 shadow-[0_24px_60px_rgba(20,0,8,0.4)] card-lift">
            <div className="space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-[#ff99d3] text-[#3d0012] flex items-center justify-center shadow-md">
                <Eye className="w-6 h-6 stroke-[2]" />
              </div>

              <span className="eyebrow text-[#ffc5e6] block tracking-widest text-[11px]">
                Our Vision
              </span>

              <h3 className="font-display text-[#f6efe6] uppercase tracking-wider text-2xl sm:text-3xl leading-snug">
                To Be The Most Trusted Name in Institutional Dining Management.
              </h3>

              <p className="font-body text-[#f6efe6]/85 text-base sm:text-lg leading-relaxed">
                We envision dining spaces where high food safety is standard, wholesome nutrition is accessible, and every meal break is a welcoming moment that brings people together.
              </p>
            </div>

            <div className="pt-5 border-t border-[#ffc5e6]/15 space-y-2.5 text-xs sm:text-sm font-sans text-[#ffc5e6]/90">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#ff99d3] shrink-0" />
                <span>Hospitality-first service standards for modern facilities</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#ff99d3] shrink-0" />
                <span>Dependable, long-term institutional partnerships</span>
              </div>
            </div>
          </div>

          {/* Mission Card */}
          <div className="rounded-[28px] p-8 sm:p-10 bg-[#3d0012]/80 border-2 border-[#ffc5e6]/25 backdrop-blur-md flex flex-col justify-between space-y-6 shadow-[0_24px_60px_rgba(20,0,8,0.4)] card-lift">
            <div className="space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-[#ff99d3] text-[#3d0012] flex items-center justify-center shadow-md">
                <Target className="w-6 h-6 stroke-[2]" />
              </div>

              <span className="eyebrow text-[#ffc5e6] block tracking-widest text-[11px]">
                Our Mission
              </span>

              <h3 className="font-display text-[#f6efe6] uppercase tracking-wider text-2xl sm:text-3xl leading-snug">
                To Deliver Fresh, Wholesome Meals Through Clean Operations.
              </h3>

              <p className="font-body text-[#f6efe6]/85 text-base sm:text-lg leading-relaxed">
                Our mission is to operate hygienic, efficient, and welcoming cafeterias every single day—serving nutritious food that fuels daily performance for corporate teams and collegiate students alike.
              </p>
            </div>

            <div className="pt-5 border-t border-[#ffc5e6]/15 space-y-2.5 text-xs sm:text-sm font-sans text-[#ffc5e6]/90">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#ff99d3] shrink-0" />
                <span>Rigorous daily kitchen cleanliness & safety adherence</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#ff99d3] shrink-0" />
                <span>Balanced, rotational daily meal menus cooked fresh</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
