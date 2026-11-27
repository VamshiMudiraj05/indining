import React from 'react';
import { Utensils, ShieldCheck, Clock, Users } from 'lucide-react';

export default function AboutAgendaSection() {
  const activities = [
    {
      icon: Utensils,
      title: 'Cafeteria & Food Court Management',
      desc: 'Complete day-to-day administration of corporate dining facilities and campus food halls.',
    },
    {
      icon: Clock,
      title: 'Daily Meal Service & Kitchen Operations',
      desc: 'Fresh daily breakfast, lunch, and late-shift meal preparations curated for nutritional vitality.',
    },
    {
      icon: ShieldCheck,
      title: 'Hygiene & Food Safety Standards',
      desc: 'Strict kitchen sanitization, raw material screening, and daily safety inspection protocols.',
    },
    {
      icon: Users,
      title: 'Vendor & Brand Coordination',
      desc: 'Curating diverse food counters, artisan beverage kiosks, and regional culinary options.',
    },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#181818] border-y border-[#35221A] relative">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-widest font-feature text-[#FFD300] font-bold">
            About Us &bull; Our Agenda
          </span>
          <h2 className="text-3xl sm:text-5xl font-headline text-[#FCF3ED] leading-tight">
            Who We Are & What We Do.
          </h2>
          <p className="text-base sm:text-lg text-[#EDD1BD]/90 font-light leading-relaxed">
            InDining & Co. is a dedicated food-services and cafeteria management partner. We take complete responsibility for your dining operations so your organization can focus on its core mission.
          </p>
        </div>

        {/* Primary Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="card-clean rounded-2xl p-6 flex flex-col justify-between space-y-4 bg-[#231B16] border border-[#35221A]"
              >
                <div className="w-11 h-11 rounded-xl bg-[#181818] border border-[#35221A] flex items-center justify-center text-[#FFD300]">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-headline text-[#FCF3ED] mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#EDD1BD]/80 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* What We Aim to Achieve Callout */}
        <div className="bg-[#231B16] border border-[#35221A] rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-headline text-[#FCF3ED]">
              What We Aim to Achieve
            </h3>
            <p className="text-sm text-[#EDD1BD]/85 font-light leading-relaxed">
              We aim to eliminate the hassle of running on-campus dining by delivering consistent, wholesome, and delicious meals every day—ensuring employees and students have a clean, pleasant dining space they enjoy returning to.
            </p>
          </div>

          <a
            href="#contact"
            className="btn-delta-yellow inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs shrink-0 shadow-md"
          >
            <span>Partner With Us</span>
          </a>
        </div>

      </div>
    </section>
  );
}
