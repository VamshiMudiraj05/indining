import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Utensils, ShieldCheck, HeartHandshake, Leaf, Smartphone, ArrowRight, CheckCircle2 } from 'lucide-react';
import { IMAGES } from '../data/assets';

const STEPS = [
  {
    id: 'curation',
    number: '01',
    tag: 'Culinary Architecture',
    title: 'Bespoke Menu Curation',
    italicWord: 'Nutrition',
    desc: 'Every organization has unique rhythms. Our executive chefs and certified clinical nutritionists design rotating multi-regional menus that balance wholesome carbohydrates, clean proteins, and cultural comfort.',
    points: [
      'Weekly rotating seasonal menus tailored to employee demographics',
      'Clinical dietician review for sustained mental stamina and afternoon focus',
      'Allergen-conscious kitchen segregation (Gluten-Free, Vegan, Jain, Keto)',
    ],
    metric: '100% Fresh',
    metricLabel: 'Scratch-cooked daily',
    image: IMAGES.chefPrep,
  },
  {
    id: 'sourcing',
    number: '02',
    tag: 'Responsible Procurement',
    title: 'Ethical Farm Sourcing',
    italicWord: 'Integrity',
    desc: 'Great dining begins at the soil. We bypass intermediaries, partnering directly with certified regional agricultural cooperatives, flour mills, and quality dairy farms to secure zero-additive produce.',
    points: [
      'Zero synthetic dyes, artificial preservatives, or chemical tenderizers',
      '100% cold-pressed and pure vegetable cooking oils',
      'Complete cold-chain tracking from farm gate to cafeteria receiving docks',
    ],
    metric: 'Farm Direct',
    metricLabel: 'Certified regional farms',
    image: IMAGES.freshProduce,
  },
  {
    id: 'hygiene',
    number: '03',
    tag: 'Safety & Compliance',
    title: 'Uncompromising Kitchen Hygiene',
    italicWord: 'HACCP Standard',
    desc: 'Safety is our baseline. Every managed cafeteria kitchen operates under strict Hazard Analysis Critical Control Point (HACCP) protocols with continuous temperature and microbiological audits.',
    points: [
      'Daily 4-tier kitchen equipment sanitization and deep-cleaning schedules',
      'Independent monthly laboratory testing of food, oil, and water samples',
      'Strict temperature logging across refrigeration, storage, and hot-holding stations',
    ],
    metric: 'HACCP & ISO',
    metricLabel: 'Zero-compromise safety audit',
    image: IMAGES.kitchenOperation,
  },
  {
    id: 'hospitality',
    number: '04',
    tag: 'Front-of-House Standard',
    title: 'Empathetic Guest Hospitality',
    italicWord: 'Warmth',
    desc: 'We train our service personnel in luxury hospitality etiquette. Diners are greeted as respected corporate guests, with prompt table clearing, courteous assistance, and genuine care.',
    points: [
      'Hospitality-trained front-of-house stewards in pristine branded attire',
      'Rapid clearing and acoustically tuned dining room seating management',
      'Immediate on-floor resolution of guest dietary queries and special requests',
    ],
    metric: '< 45 Sec',
    metricLabel: 'Rapid table turnover & bussing',
    image: IMAGES.tableSetting,
  },
  {
    id: 'technology',
    number: '05',
    tag: 'Digital Innovation',
    title: 'Frictionless Digital Dining',
    italicWord: 'Zero Lines',
    desc: 'Lunch hour should be spent savoring food, not standing in queues. Our digital stack synchronizes self-checkout kiosks, mobile pre-ordering, and kitchen display systems to eliminate rush bottlenecks.',
    points: [
      'Mobile app ordering with real-time slot booking and order status tracking',
      'Self-service touch kiosks equipped with RFID and corporate badge tap',
      'Live kitchen display analytics ensuring peak throughput under 3 minutes',
    ],
    metric: '0 Queues',
    metricLabel: 'Smart peak-hour dispatch',
    image: IMAGES.digitalKiosk,
  },
];

export default function DiningCycle() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STEPS[activeIdx];

  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8 bg-[#181818] border-y border-[#35221a] relative overflow-hidden">
      {/* Ambient background light */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[#ffd300]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#e70025]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#231b16] border border-[#35221a] text-[#ffd300] text-xs font-feature mb-4 shadow-[0_0_15px_rgba(255,211,0,0.15)]">
            <span>The InDining Journey &bull; Operational Lifecycle</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-headline text-[#fcf3ed] leading-[1.1] mb-5">
            The Craft of <span className="mix-italic text-[#ffd300]">Hospitality</span>, Step by Step.
          </h2>

          <p className="text-base sm:text-lg text-[#edd1bd]/85 font-light leading-relaxed">
            From field cultivation to front-of-house table service, explore how our end-to-end operational discipline guarantees excellence every single day.
          </p>
        </div>

        {/* Interactive Step Navigator */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3 mb-14">
          {STEPS.map((step, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={step.id}
                onClick={() => setActiveIdx(idx)}
                className={`p-4 sm:p-5 rounded-2xl text-left border transition-all duration-300 relative group cursor-pointer ${
                  isActive
                    ? 'bg-[#231b16] border-[#ffd300] shadow-[0_0_25px_rgba(255,211,0,0.2)]'
                    : 'bg-[#120a06]/60 border-[#35221a] hover:border-[#ffd300]/40 hover:bg-[#231b16]/70'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-feature font-bold ${isActive ? 'text-[#ffd300]' : 'text-[#e3c1ad]/60'}`}>
                    {step.number}
                  </span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-[#ffd300] shadow-[0_0_8px_#ffd300]" />
                  )}
                </div>
                <h4 className={`text-sm sm:text-base font-headline leading-tight ${isActive ? 'text-[#fcf3ed] font-medium' : 'text-[#edd1bd]/70'}`}>
                  {step.title}
                </h4>

                {/* Active Indicator Bar */}
                <div className="mt-3 w-full h-[2px] bg-[#35221a] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-[#ffd300]"
                    initial={{ width: 0 }}
                    animate={{ width: isActive ? '100%' : '0%' }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Showcase Card with AnimatePresence */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#231b16] border border-[#35221a] rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Storytelling & Checklist */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="tag-flag-red px-3 py-1 rounded-md text-[11px]">
                    Phase {current.number}
                  </span>
                  <span className="text-xs uppercase tracking-widest font-feature text-[#ffd300]">
                    {current.tag}
                  </span>
                </div>

                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-headline text-[#fcf3ed] leading-tight">
                  {current.title} — <span className="mix-italic text-[#ffd300]">{current.italicWord}</span>
                </h3>

                <p className="text-base sm:text-lg text-[#edd1bd]/90 leading-relaxed font-light">
                  {current.desc}
                </p>

                <div className="space-y-3 pt-2">
                  <h5 className="text-xs uppercase tracking-wider font-feature font-bold text-[#fcf3ed]">
                    Institutional Operational Standards:
                  </h5>
                  <div className="space-y-2.5">
                    {current.points.map((pt, i) => (
                      <div key={i} className="flex items-start gap-3 bg-[#181818] border border-[#35221a] p-3.5 rounded-xl">
                        <CheckCircle2 className="w-4 h-4 text-[#ffd300] shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-[#edd1bd]">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Metric pill */}
                <div className="pt-4 flex items-center gap-6 border-t border-[#35221a]">
                  <div>
                    <span className="text-2xl sm:text-3xl font-headline text-[#ffd300] font-bold block">
                      {current.metric}
                    </span>
                    <span className="text-xs font-feature text-[#e3c1ad]">
                      {current.metricLabel}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Full-Bleed Editorial Visual */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-2xl overflow-hidden border border-[#35221a] shadow-2xl group">
                  <motion.img
                    key={current.image}
                    initial={{ scale: 1.08, opacity: 0.8 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    src={current.image}
                    alt={current.title}
                    className="w-full h-[400px] sm:h-[480px] object-cover filter brightness-95 contrast-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent opacity-75" />
                  
                  {/* Floating chapter stamp */}
                  <div className="absolute bottom-5 left-5 right-5 bg-[#181818]/90 backdrop-blur-md border border-[#35221a] p-4 rounded-xl">
                    <span className="text-[11px] font-feature uppercase tracking-wider text-[#ffd300] block mb-0.5">
                      Operational Pillar {current.number}
                    </span>
                    <p className="text-xs text-[#fcf3ed] font-headline italic">
                      "InDining & Co. — Where Memories Begin."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

