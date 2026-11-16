import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Building2, Users, Sparkles, ArrowRight, CheckCircle2, RotateCcw, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

const QUESTIONS = [
  {
    id: 'type',
    question: 'What type of facility are you looking to elevate?',
    subtitle: 'Select your operational environment',
    options: [
      { id: 'it-park', label: 'IT Park / Tech Campus', desc: 'High-density tech teams with 24/7 multi-shift schedules' },
      { id: 'corporate-hq', label: 'Corporate Headquarters', desc: 'Executive leadership, clients, and dedicated workplace dining' },
      { id: 'university', label: 'University / College Campus', desc: 'Vibrant student residential dining halls and communal food courts' },
      { id: 'commercial', label: 'Commercial Business Hub / SEZ', desc: 'Centralized multi-tenant commercial cafeteria pavilions' },
    ],
  },
  {
    id: 'volume',
    question: 'What is your estimated daily diner headcount?',
    subtitle: 'Helps us calculate peak rush throughput & kitchen square footage',
    options: [
      { id: 'small', label: '300 – 800 Diners Daily', desc: 'Boutique cafeteria or executive dining lounge format' },
      { id: 'medium', label: '800 – 2,500 Diners Daily', desc: 'Multi-counter high-throughput corporate food hall' },
      { id: 'large', label: '2,500 – 8,000+ Diners Daily', desc: 'Campus-wide multi-building institutional dining network' },
    ],
  },
  {
    id: 'priority',
    question: 'What is your primary operational priority?',
    subtitle: 'Our culinary architecture aligns directly with your core objective',
    options: [
      { id: 'digital', label: 'Zero Queues & Smart Digital Ordering', desc: 'Self-checkout kiosks, mobile pre-ordering, and rapid slot pickup' },
      { id: 'wellness', label: 'Nutritional Balance & Clean Farm Food', desc: 'Dietician-approved healthy meal rotations with zero additives' },
      { id: 'variety', label: 'Curated Multi-Brand Food Court', desc: 'Renowned regional QSRs and artisan coffee kiosks under one roof' },
    ],
  },
];

export default function DiningMatcher() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const handleSelect = (optionId) => {
    const currentQ = QUESTIONS[step];
    const newAnswers = { ...answers, [currentQ.id]: optionId };
    setAnswers(newAnswers);

    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const calculateResult = (ans) => {
    let blueprint = {
      title: 'Enterprise Multi-Shift Food Hall',
      format: 'Decentralized Stations + Mobile Pre-Order Stack',
      recommendedModel: 'Hybrid Cafeteria with Dedicated Executive Barista Bar',
      features: [
        'HACCP certified central preparation kitchen with hot-holding bays',
        'Dual lane self-service kiosks eliminating 1:00 PM rush bottlenecks',
        'Weekly rotating regional menu curated by clinical nutritionists',
        'Dedicated 24/7 night café counter for evening engineering shifts',
      ],
    };

    if (ans.type === 'university') {
      blueprint = {
        title: 'Collegiate Vitality & Campus Food Plaza',
        format: 'Continuous Serving Bays + Student Meal Pass System',
        recommendedModel: 'Nutritious High-Capacity Student Cafeteria',
        features: [
          'Affordable wholesome pan-Indian and continental comfort cuisines',
          'Dietician-approved student meal subscription plans with contactless RFID tap',
          'Late-night study café operating during exam weeks and project crunches',
          'Active student dining council engagement and open kitchen audits',
        ],
      };
    } else if (ans.type === 'corporate-hq') {
      blueprint = {
        title: 'Executive Hospitality & Workplace Dining Lounge',
        format: 'Artisanal Roastery + Chef Plated Buffets',
        recommendedModel: 'Hotel-Grade Workplace Hospitality Management',
        features: [
          'VIP client and board meeting dining service with white-glove stewarding',
          'Specialty single-origin coffee lounge with trained artisan baristas',
          'Clean-label grab-and-go micro-market for all-day wholesome replenishment',
          'Acoustically tuned seating layouts fostering team collaboration',
        ],
      };
    }

    setResult(blueprint);
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setResult(null);
  };

  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8 border-b border-[#35221a] relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#181818] border border-[#ffd300]/40 text-[#ffd300] text-xs font-feature mb-4 shadow-md">
            <span>Interactive Tool &bull; Modeled on Delta Cafés Quiz</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-headline text-[#fcf3ed] leading-tight mb-4">
            Discover Your Tailored <span className="mix-italic text-[#ffd300]">Dining Solution</span>.
          </h2>

          <p className="text-base sm:text-lg text-[#edd1bd]/85 font-light">
            Answer three quick questions to calculate the optimal cafeteria management blueprint for your facility.
          </p>
        </div>

        {/* Card Box */}
        <div className="bg-[#181818] border border-[#35221a] rounded-3xl p-6 sm:p-12 shadow-2xl relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ffd300] via-[#cd3905] to-[#ffd300]" />

          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between border-b border-[#35221a] pb-6">
                  <div>
                    <span className="text-xs uppercase font-feature font-bold text-[#ffd300] tracking-wider block mb-1">
                      Step 0{step + 1} of 0{QUESTIONS.length}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-headline text-[#fcf3ed]">
                      {QUESTIONS[step].question}
                    </h3>
                    <p className="text-xs text-[#edd1bd]/70 font-light mt-1">
                      {QUESTIONS[step].subtitle}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {QUESTIONS[step].options.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => handleSelect(opt.id)}
                      className="p-6 rounded-2xl bg-[#231b16] border border-[#35221a] hover:border-[#ffd300] hover:bg-[#120a06] text-left transition-all duration-300 group cursor-pointer shadow-md hover:shadow-[0_0_20px_rgba(255,211,0,0.15)]"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-headline text-[#fcf3ed] group-hover:text-[#ffd300] transition-colors">
                          {opt.label}
                        </h4>
                        <ArrowRight className="w-4 h-4 text-[#edd1bd]/40 group-hover:text-[#ffd300] group-hover:translate-x-1 transition-all" />
                      </div>
                      <p className="text-xs text-[#edd1bd]/75 font-light leading-relaxed">
                        {opt.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
              >
                <div className="flex items-start justify-between border-b border-[#35221a] pb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="tag-flag-red px-2.5 py-0.5 rounded text-[10px]">
                        Recommended Blueprint
                      </span>
                      <span className="text-xs uppercase tracking-widest font-feature text-[#ffd300] font-bold">
                        Calculated Architecture
                      </span>
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-headline text-[#fcf3ed]">
                      {result.title}
                    </h3>
                    <p className="text-sm text-[#edd1bd]/80 font-headline italic mt-1">
                      Format: {result.format}
                    </p>
                  </div>

                  <button
                    onClick={reset}
                    className="p-2.5 rounded-full border border-[#35221a] hover:border-[#ffd300] text-[#edd1bd] hover:text-[#ffd300] transition-all cursor-pointer"
                    title="Restart assessment"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs uppercase tracking-wider font-feature font-bold text-[#fcf3ed]">
                    Recommended Operational Specifications:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {result.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-3 bg-[#231b16] border border-[#35221a] p-4 rounded-xl">
                        <CheckCircle2 className="w-4 h-4 text-[#ffd300] shrink-0 mt-0.5" />
                        <span className="text-xs text-[#edd1bd] leading-relaxed">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact?type=partner"
                    className="btn-delta-yellow inline-flex items-center gap-2 px-8 py-4 rounded-full text-xs shadow-xl"
                  >
                    <span>Request Proposal for This Blueprint</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </Link>

                  <button
                    onClick={reset}
                    className="inline-flex items-center gap-2 border border-[#35221a] hover:border-[#edd1bd] text-[#edd1bd] px-6 py-4 rounded-full text-xs font-feature font-bold uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Try Another Facility Profile
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

