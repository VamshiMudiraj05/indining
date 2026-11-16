import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Target,
  Heart,
  ShieldCheck,
  Sparkles,
  Users,
  Award,
  ArrowRight,
  Utensils,
  Eye,
  CheckCircle2
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import CtaBanner from '../components/CtaBanner';
import { IMAGES } from '../data/assets';

export default function About() {
  return (
    <div className="pt-24 pb-16 space-y-24">
      {/* HERO SECTION */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#2B1B14]">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 text-xs uppercase tracking-widest font-semibold font-feature rounded-full bg-[#F5A800]/15 text-[#F5A800] border border-[#F5A800]/30">
            About InDining & Co.
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-headline text-[#FCF3ED] leading-tight">
            Where Shared Moments Turn Into Lasting Memories.
          </h1>

          <p className="text-lg sm:text-xl text-[#EDD1BD]/90 font-light leading-relaxed max-w-3xl mx-auto">
            InDining & Co. is a hospitality and food-services management company dedicated to designing, operating, and revitalizing corporate and educational dining environments.
          </p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative">
              <div className="rounded-3xl overflow-hidden border border-[#35221A] shadow-2xl relative">
                <img
                  src={IMAGES.tableSetting}
                  alt="InDining & Co. Hospitality Culture"
                  className="w-full h-[480px] object-cover filter brightness-90 contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-75" />
                <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-[#141414]/90 backdrop-blur-md border border-[#35221A]">
                  <p className="text-sm font-headline italic text-[#FCF3ED]">
                    "Food brings people together like nothing else. In institutional settings, it is the anchor of community life."
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-widest font-semibold text-[#F5A800] font-feature">
                Our Story
              </span>

              <h2 className="text-3xl sm:text-4xl font-headline text-[#FCF3ED] leading-snug">
                Born From a Simple Truth: Institutions Deserve Better Food Experiences.
              </h2>

              <p className="text-base text-[#EDD1BD]/90 leading-relaxed">
                For decades, institutional cafeterias were treated merely as functional utilities—places characterized by repetitive menus, long lines, uninspired spaces, and indifferent service. We founded InDining & Co. to fundamentally challenge that status quo.
              </p>

              <p className="text-base text-[#EDD1BD]/85 leading-relaxed">
                We believe that every professional taking a break from a demanding workday, and every student recharging between lectures, deserves a warm, hospitable dining space that inspires well-being.
              </p>

              <p className="text-sm text-[#EDD1BD]/75 leading-relaxed">
                By infusing luxury hotel hospitality standards, culinary integrity, and frictionless digital technology into corporate and campus cafeterias, we turn routine meal breaks into genuine social moments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#1e130c] border-y border-[#35221A]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Mission */}
            <div className="bg-[#141414] border border-[#35221A] hover:border-[#F5A800]/50 rounded-3xl p-8 sm:p-10 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-[#2B1B14] border border-[#35221A] flex items-center justify-center text-[#F5A800] mb-6">
                <Target className="w-6 h-6" />
              </div>
              <span className="text-xs uppercase tracking-widest font-semibold text-[#F5A800] font-feature block mb-2">
                Our Mission
              </span>
              <h3 className="text-2xl sm:text-3xl font-headline text-[#FCF3ED] mb-4">
                To Elevate Institutional Dining Through Hospitality Excellence
              </h3>
              <p className="text-sm sm:text-base text-[#EDD1BD]/85 leading-relaxed">
                To engineer, operate, and continuously nurture dining spaces that provide nourishing nutrition, warm hospitality, and operational reliability for corporate organizations, IT campuses, and universities.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-[#141414] border border-[#35221A] hover:border-[#F5A800]/50 rounded-3xl p-8 sm:p-10 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-[#2B1B14] border border-[#35221A] flex items-center justify-center text-[#F5A800] mb-6">
                <Eye className="w-6 h-6" />
              </div>
              <span className="text-xs uppercase tracking-widest font-semibold text-[#F5A800] font-feature block mb-2">
                Our Vision
              </span>
              <h3 className="text-2xl sm:text-3xl font-headline text-[#FCF3ED] mb-4">
                To Be The Most Trusted Name in Institutional Dining
              </h3>
              <p className="text-sm sm:text-base text-[#EDD1BD]/85 leading-relaxed">
                To set the benchmark for modern dining facilities where cleanliness is non-negotiable, culinary variety is celebrated, and every dining hall is remembered as a cherished community destination.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="Guiding Principles"
            badgeVariant="amber"
            title="Our Core Values"
            subtitle="The foundational beliefs that guide our kitchen practices, vendor partnerships, and staff conduct every single day."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            <div className="bg-[#141414] border border-[#35221A] p-6 sm:p-8 rounded-2xl hover:border-[#F5A800]/40 transition-all">
              <span className="text-2xl font-headline text-[#F5A800] block mb-3 font-semibold">01</span>
              <h4 className="text-xl font-headline text-[#FCF3ED] mb-3">Culinary Integrity</h4>
              <p className="text-xs sm:text-sm text-[#EDD1BD]/80 leading-relaxed">
                Real food prepared fresh from authentic raw ingredients. No harmful additives, artificial food dyes, or substandard substitutions.
              </p>
            </div>

            <div className="bg-[#141414] border border-[#35221A] p-6 sm:p-8 rounded-2xl hover:border-[#F5A800]/40 transition-all">
              <span className="text-2xl font-headline text-[#F5A800] block mb-3 font-semibold">02</span>
              <h4 className="text-xl font-headline text-[#FCF3ED] mb-3">Hospitality First</h4>
              <p className="text-xs sm:text-sm text-[#EDD1BD]/80 leading-relaxed">
                We view diners as guests, not transactions. Courteous smiles, attentive table bussing, and empathetic customer care define our staff.
              </p>
            </div>

            <div className="bg-[#141414] border border-[#35221A] p-6 sm:p-8 rounded-2xl hover:border-[#F5A800]/40 transition-all">
              <span className="text-2xl font-headline text-[#F5A800] block mb-3 font-semibold">03</span>
              <h4 className="text-xl font-headline text-[#FCF3ED] mb-3">Uncompromising Hygiene</h4>
              <p className="text-xs sm:text-sm text-[#EDD1BD]/80 leading-relaxed">
                Zero tolerance for sanitation compromises. We adhere to stringent international food safety practices and continuous microbiological tests.
              </p>
            </div>

            <div className="bg-[#141414] border border-[#35221A] p-6 sm:p-8 rounded-2xl hover:border-[#F5A800]/40 transition-all">
              <span className="text-2xl font-headline text-[#F5A800] block mb-3 font-semibold">04</span>
              <h4 className="text-xl font-headline text-[#FCF3ED] mb-3">Digital Innovation</h4>
              <p className="text-xs sm:text-sm text-[#EDD1BD]/80 leading-relaxed">
                Continuous adoption of smart ordering, self-service kiosks, and real-time kitchen logistics to respect our diners' valuable time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR APPROACH TO HOSPITALITY */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#1e130c] border-t border-[#35221A]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-widest font-semibold text-[#F5A800] font-feature">
                Operational Philosophy
              </span>

              <h2 className="text-3xl sm:text-4xl font-headline text-[#FCF3ED] leading-tight">
                Our Approach to Food & Hospitality Management
              </h2>

              <p className="text-base text-[#EDD1BD]/90 leading-relaxed">
                Successful dining facility management is an intricate symphony of logistics, culinary passion, and facilities management. Our approach rests on four interdependent pillars:
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#141414] border border-[#35221A]">
                  <div className="w-8 h-8 rounded-lg bg-[#2B1B14] border border-[#F5A800]/40 flex items-center justify-center text-[#F5A800] shrink-0 font-bold text-xs font-feature">
                    A
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#FCF3ED] uppercase tracking-wider font-feature">
                      Bespoke Menu Engineering
                    </h4>
                    <p className="text-xs text-[#EDD1BD]/80 mt-1">
                      Menus crafted to match user demographics, dietary preferences, shifting seasons, and caloric balance.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#141414] border border-[#35221A]">
                  <div className="w-8 h-8 rounded-lg bg-[#2B1B14] border border-[#F5A800]/40 flex items-center justify-center text-[#F5A800] shrink-0 font-bold text-xs font-feature">
                    B
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#FCF3ED] uppercase tracking-wider font-feature">
                      Rigorous Quality Control
                    </h4>
                    <p className="text-xs text-[#EDD1BD]/80 mt-1">
                      Systematic raw material verification, cold chain monitoring, and daily cleanliness inspection protocols.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#141414] border border-[#35221A]">
                  <div className="w-8 h-8 rounded-lg bg-[#2B1B14] border border-[#F5A800]/40 flex items-center justify-center text-[#F5A800] shrink-0 font-bold text-xs font-feature">
                    C
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#FCF3ED] uppercase tracking-wider font-feature">
                      People-Centered Service
                    </h4>
                    <p className="text-xs text-[#EDD1BD]/80 mt-1">
                      Front-line staff trained in respectful interpersonal communication, active listening, and swift issue resolution.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-[#35221A] shadow-2xl">
                <img
                  src={IMAGES.kitchenOperation}
                  alt="InDining Kitchen Quality Assurance"
                  className="w-full h-[460px] object-cover filter contrast-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <CtaBanner
        badge="Join Hands"
        title="Experience The InDining Hospitality Difference"
        subtitle="Speak with our hospitality directors to understand how we can enhance your institution's dining services."
      />
    </div>
  );
}

