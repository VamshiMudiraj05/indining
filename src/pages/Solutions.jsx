import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  Building2,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Users,
  Clock,
  Sparkles,
  ShieldAlert,
  ChevronRight
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import CtaBanner from '../components/CtaBanner';
import { SOLUTIONS } from '../data/solutionsData';
import { IMAGES } from '../data/assets';

export default function Solutions() {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('corporate');

  useEffect(() => {
    if (location.hash === '#educational') {
      setActiveTab('educational');
      const el = document.getElementById('educational');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (location.hash === '#corporate') {
      setActiveTab('corporate');
      const el = document.getElementById('corporate');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.hash]);

  const corporate = SOLUTIONS.corporate;
  const educational = SOLUTIONS.educational;

  return (
    <div className="pt-24 pb-16 space-y-24">
      {/* HERO SECTION */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#2B1B14] overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 text-xs uppercase tracking-widest font-semibold font-feature rounded-full bg-[#F5A800]/15 text-[#F5A800] border border-[#F5A800]/30">
            Tailored Industry Solutions
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-headline text-[#FCF3ED] leading-tight">
            Specialized Dining Architectures for Corporate & Academic Campuses
          </h1>

          <p className="text-lg sm:text-xl text-[#EDD1BD]/90 font-light leading-relaxed max-w-3xl mx-auto">
            Whether powering multi-shift tech teams in major IT hubs or nurturing collegiate communities in prestigious universities, we deliver purpose-built food services.
          </p>

          {/* Solution Selector Tabs */}
          <div className="pt-8 flex justify-center">
            <div className="inline-flex p-1.5 rounded-full bg-[#141414] border border-[#35221A]">
              <button
                onClick={() => {
                  setActiveTab('corporate');
                  document.getElementById('corporate')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs uppercase tracking-wider font-bold font-feature transition-all ${
                  activeTab === 'corporate'
                    ? 'bg-[#F5A800] text-[#141414] shadow-lg'
                    : 'text-[#EDD1BD] hover:text-[#FCF3ED]'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>Corporate Dining</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('educational');
                  document.getElementById('educational')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs uppercase tracking-wider font-bold font-feature transition-all ${
                  activeTab === 'educational'
                    ? 'bg-[#F5A800] text-[#141414] shadow-lg'
                    : 'text-[#EDD1BD] hover:text-[#FCF3ED]'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Educational Dining</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: CORPORATE DINING */}
      <section id="corporate" className="px-4 sm:px-6 lg:px-8 scroll-mt-32">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Header & Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#142115] border border-[#35221A] text-[#F5A800] text-xs uppercase tracking-widest font-feature">
                <Building2 className="w-3.5 h-3.5" />
                <span>Sector Focus 01</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-headline text-[#FCF3ED] leading-tight">
                Corporate Dining Solutions
              </h2>

              <p className="text-base sm:text-lg text-[#EDD1BD] leading-relaxed">
                {corporate.tagline}
              </p>

              <p className="text-sm text-[#EDD1BD]/80 leading-relaxed">
                {corporate.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {corporate.features.map((feat, i) => (
                  <div key={i} className="bg-[#141414] border border-[#35221A] p-4 rounded-xl">
                    <h5 className="text-xs font-bold text-[#F5A800] uppercase font-feature mb-1">{feat.title}</h5>
                    <p className="text-[11px] text-[#EDD1BD]/75 leading-normal">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-[#35221A] shadow-2xl relative">
                <img
                  src={corporate.image}
                  alt="Corporate Dining Atmosphere"
                  className="w-full h-[460px] object-cover filter contrast-105"
                />
              </div>
            </div>
          </div>

          {/* The 5 Key Corporate Environments */}
          <div className="space-y-6">
            <h3 className="text-2xl font-headline text-[#FCF3ED]">
              Corporate Environments We Serve
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {corporate.segments.map((seg, idx) => {
                const Icon = seg.icon;
                return (
                  <div
                    key={idx}
                    className="bg-[#141414] border border-[#35221A] hover:border-[#F5A800]/50 rounded-2xl p-6 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#2B1B14] border border-[#35221A] flex items-center justify-center text-[#F5A800] mb-4 group-hover:border-[#F5A800]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-lg font-headline text-[#FCF3ED] mb-2">{seg.title}</h4>
                    <p className="text-xs text-[#EDD1BD]/80 leading-relaxed mb-4">{seg.desc}</p>
                    <ul className="space-y-1.5 pt-2 border-t border-[#35221A]/60">
                      {seg.highlights.map((h, i) => (
                        <li key={i} className="flex items-center gap-2 text-[11px] text-[#E3C1AD]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F5A800]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}

              {/* Inquiry card */}
              <div className="bg-[#1e130c] border border-[#F5A800]/30 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-bold text-[#F5A800] font-feature block mb-2">Corporate Inquiries</span>
                  <h4 className="text-xl font-headline text-[#FCF3ED] mb-2">Power Your Office Dining</h4>
                  <p className="text-xs text-[#EDD1BD]/80 leading-relaxed mb-4">
                    Book an onsite inspection and receive an institutional cafeteria proposal for your tech campus.
                  </p>
                </div>
                <Link
                  to="/contact?type=corporate"
                  className="inline-flex items-center justify-between bg-[#F5A800] text-[#141414] px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider font-feature hover:bg-[#ffb414] transition-all"
                >
                  <span>Connect With Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIVIDER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-[#35221A] to-transparent" />
      </div>

      {/* SECTION 2: EDUCATIONAL DINING */}
      <section id="educational" className="px-4 sm:px-6 lg:px-8 scroll-mt-32">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Header & Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="rounded-3xl overflow-hidden border border-[#35221A] shadow-2xl relative">
                <img
                  src={educational.image}
                  alt="University Students Dining Atmosphere"
                  className="w-full h-[460px] object-cover filter contrast-105"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#142115] border border-[#35221A] text-[#F5A800] text-xs uppercase tracking-widest font-feature">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Sector Focus 02</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-headline text-[#FCF3ED] leading-tight">
                Educational Dining Solutions
              </h2>

              <p className="text-base sm:text-lg text-[#EDD1BD] leading-relaxed">
                {educational.tagline}
              </p>

              <p className="text-sm text-[#EDD1BD]/80 leading-relaxed">
                {educational.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {educational.features.map((feat, i) => (
                  <div key={i} className="bg-[#141414] border border-[#35221A] p-4 rounded-xl">
                    <h5 className="text-xs font-bold text-[#F5A800] uppercase font-feature mb-1">{feat.title}</h5>
                    <p className="text-[11px] text-[#EDD1BD]/75 leading-normal">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* The 5 Key Educational Environments */}
          <div className="space-y-6">
            <h3 className="text-2xl font-headline text-[#FCF3ED]">
              Academic Environments We Serve
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {educational.segments.map((seg, idx) => {
                const Icon = seg.icon;
                return (
                  <div
                    key={idx}
                    className="bg-[#141414] border border-[#35221A] hover:border-[#F5A800]/50 rounded-2xl p-6 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#2B1B14] border border-[#35221A] flex items-center justify-center text-[#F5A800] mb-4 group-hover:border-[#F5A800]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-lg font-headline text-[#FCF3ED] mb-2">{seg.title}</h4>
                    <p className="text-xs text-[#EDD1BD]/80 leading-relaxed mb-4">{seg.desc}</p>
                    <ul className="space-y-1.5 pt-2 border-t border-[#35221A]/60">
                      {seg.highlights.map((h, i) => (
                        <li key={i} className="flex items-center gap-2 text-[11px] text-[#E3C1AD]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F5A800]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}

              {/* Educational inquiry card */}
              <div className="bg-[#1e130c] border border-[#F5A800]/30 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-bold text-[#F5A800] font-feature block mb-2">Campus Inquiries</span>
                  <h4 className="text-xl font-headline text-[#FCF3ED] mb-2">Transform Your University Dining</h4>
                  <p className="text-xs text-[#EDD1BD]/80 leading-relaxed mb-4">
                    Upgrade your campus cafeteria with nourishing recipes, clean kitchens, and student meal passes.
                  </p>
                </div>
                <Link
                  to="/contact?type=educational"
                  className="inline-flex items-center justify-between bg-[#F5A800] text-[#141414] px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider font-feature hover:bg-[#ffb414] transition-all"
                >
                  <span>Connect With Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <CtaBanner
        badge="Institutional Partnership"
        title="Schedule a Site Walkthrough & Culinary Review"
        subtitle="Our operational leadership evaluates existing facilities, dining room acoustics, queue throughput, and vendor configurations."
      />
    </div>
  );
}

