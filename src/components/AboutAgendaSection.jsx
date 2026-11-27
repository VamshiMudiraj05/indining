import React from 'react';
import { Utensils, ShieldCheck, Clock, Store, ArrowRight } from 'lucide-react';

export default function AboutAgendaSection() {
  const activities = [
    {
      num: '01',
      icon: Utensils,
      title: 'Cafeteria & Food Hall Management',
      tag: 'Turnkey Governance',
      desc: 'Complete day-to-day administration of corporate dining facilities, campus food courts, and executive break areas.',
    },
    {
      num: '02',
      icon: Clock,
      title: 'Daily Meal Service Operations',
      tag: 'Rotational Menus',
      desc: 'Fresh breakfast, lunch, and late-shift meal preparations cooked on-site and curated for nutritional vitality.',
    },
    {
      num: '03',
      icon: ShieldCheck,
      title: 'Hygiene & Food Safety Standards',
      tag: 'Daily Screening',
      desc: 'Strict kitchen sanitization, raw material quality auditing, clean water verification, and waste-clearing protocols.',
    },
    {
      num: '04',
      icon: Store,
      title: 'Vendor & Brand Coordination',
      tag: 'Curated Variety',
      desc: 'Curating diverse food counters, artisan specialty beverages, and regional cuisines under unified billing and hygiene standards.',
    },
  ];

  return (
    <section id="about" className="relative bg-[#f6efe6] text-[#2a0d10] py-24 lg:py-32 overflow-hidden">
      {/* Paper texture overlay from ui/assets */}
      <div className="grain pointer-events-none opacity-20" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-12 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="eyebrow text-[#63001e]/80 eyebrow-dash inline-flex items-center justify-center">
            About Us &bull; Our Agenda
          </span>
          
          <h2 className="font-display text-[#63001e] text-stroke uppercase tracking-normal leading-[1.1] text-4xl sm:text-5xl lg:text-6xl">
            A Hospitality Tradition <em className="display-italic">Reinvented.</em>
          </h2>

          <p className="font-body text-[#2a0d10]/80 text-base sm:text-xl leading-relaxed pt-2">
            InDining & Co. is a dedicated food-services and institutional cafeteria management partner. We take complete responsibility for your dining operations so your organization can focus on its core mission.
          </p>
        </div>

        {/* 4 Activities Grid in Madie menu style */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {activities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative bg-white/85 rounded-3xl p-7 sm:p-9 border border-[#63001e]/10 card-lift flex flex-col justify-between space-y-6 shadow-[0_8px_24px_rgba(99,0,30,0.04)]"
              >
                {/* Napkin subtle background accent */}
                <div className="napkin absolute top-3 right-3 w-16 h-16 rounded-2xl bg-[#ecdfd0]/40 -z-0 pointer-events-none" />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#63001e] text-[#f6efe6] flex items-center justify-center shadow-md">
                      <Icon className="w-6 h-6 stroke-[1.8]" />
                    </div>
                    <span className="mono text-[#63001e]/40 text-xs font-semibold">
                      {item.num}
                    </span>
                  </div>

                  <div>
                    <span className="mono inline-block text-[11px] uppercase tracking-wider text-[#63001e] bg-[#ffc5e6]/35 rounded-full px-3 py-1 mb-2.5">
                      {item.tag}
                    </span>
                    <h3 className="font-display text-[#63001e] uppercase tracking-wider text-xl sm:text-2xl leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  <p className="font-body text-[#2a0d10]/75 text-sm sm:text-base leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* What We Aim to Achieve Callout */}
        <div className="rounded-[28px] bg-[#63001e] text-[#f6efe6] p-8 sm:p-12 shadow-[0_20px_50px_rgba(99,0,30,0.25)] flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="grain pointer-events-none opacity-25" />

          <div className="relative z-10 space-y-3 max-w-2xl text-center md:text-left">
            <span className="eyebrow text-[#ffc5e6] tracking-widest text-[11px] block">
              What We Aim To Achieve
            </span>
            <h3 className="font-display uppercase text-2xl sm:text-3xl lg:text-4xl leading-tight">
              Seamless Cafeterias. Nourished Communities.
            </h3>
            <p className="font-body text-[#f6efe6]/85 text-sm sm:text-base leading-relaxed">
              We aim to eliminate the hassle of running on-campus dining by delivering consistent, wholesome meals every single day—ensuring employees and students have a clean, welcoming dining space they genuinely look forward to visiting.
            </p>
          </div>

          <div className="relative z-10 shrink-0">
            <a href="#contact" className="btn-rose">
              <span>Partner With Us</span>
              <ArrowRight className="w-4 h-4 stroke-[2]" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
