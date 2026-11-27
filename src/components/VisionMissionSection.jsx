import React from 'react';
import { Eye, Target, CheckCircle2 } from 'lucide-react';

export default function VisionMissionSection() {
  return (
    <section id="vision-mission" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#231B16] relative">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest font-feature text-[#FFD300] font-bold">
            Guiding Principles
          </span>
          <h2 className="text-3xl sm:text-5xl font-headline text-[#FCF3ED] leading-tight">
            Our Vision & Mission.
          </h2>
          <p className="text-base text-[#EDD1BD]/85 font-light">
            Our guiding purpose and everyday commitment to the communities we serve.
          </p>
        </div>

        {/* Vision & Mission Side-by-Side Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Vision Card */}
          <div className="card-clean rounded-3xl p-8 sm:p-10 bg-[#181818] border border-[#35221A] flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#231B16] border border-[#35221A] flex items-center justify-center text-[#FFD300]">
                <Eye className="w-6 h-6" />
              </div>

              <span className="text-xs uppercase tracking-widest font-feature text-[#FFD300] font-bold block">
                Our Vision
              </span>

              <h3 className="text-2xl sm:text-3xl font-headline text-[#FCF3ED] leading-snug">
                To Be The Most Trusted Name in Institutional Dining Management.
              </h3>

              <p className="text-sm sm:text-base text-[#EDD1BD]/85 font-light leading-relaxed">
                We envision dining spaces where high food safety is standard, wholesome nutrition is accessible, and every meal break is a welcoming moment that brings people together.
              </p>
            </div>

            <div className="pt-4 border-t border-[#35221A]/70 space-y-2 text-xs text-[#E3C1AD]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFD300] shrink-0" />
                <span>Hospitality-first service standards</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFD300] shrink-0" />
                <span>Dependable long-term institutional partnerships</span>
              </div>
            </div>
          </div>

          {/* Mission Card */}
          <div className="card-clean rounded-3xl p-8 sm:p-10 bg-[#181818] border border-[#35221A] flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#231B16] border border-[#35221A] flex items-center justify-center text-[#FFD300]">
                <Target className="w-6 h-6" />
              </div>

              <span className="text-xs uppercase tracking-widest font-feature text-[#FFD300] font-bold block">
                Our Mission
              </span>

              <h3 className="text-2xl sm:text-3xl font-headline text-[#FCF3ED] leading-snug">
                To Deliver Fresh, Wholesome Meals Through Clean Operations.
              </h3>

              <p className="text-sm sm:text-base text-[#EDD1BD]/85 font-light leading-relaxed">
                Our mission is to operate hygienic, efficient, and welcoming cafeterias every single day—serving nutritious food that fuels performance for corporate teams and collegiate students alike.
              </p>
            </div>

            <div className="pt-4 border-t border-[#35221A]/70 space-y-2 text-xs text-[#E3C1AD]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFD300] shrink-0" />
                <span>Daily kitchen cleanliness and safety adherence</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFD300] shrink-0" />
                <span>Balanced, rotational daily meal menus</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
