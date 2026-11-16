import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils,
  Building2,
  GraduationCap,
  HeartHandshake,
  Clock,
  Award,
  CheckCircle2,
  ChevronRight,
  Smartphone,
  Star
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import CtaBanner from '../components/CtaBanner';
import ContactForm from '../components/ContactForm';
import MarqueeTicker from '../components/MarqueeTicker';
import DiningCycle from '../components/DiningCycle';
import ProductsCarousel from '../components/ProductsCarousel';
import DiningMatcher from '../components/DiningMatcher';
import { SERVICES } from '../data/servicesData';
import { SOLUTIONS } from '../data/solutionsData';
import { IMAGES } from '../data/assets';

export default function Home() {
  return (
    <div className="space-y-0 overflow-hidden text-[#f8eae0]">
      
      {/* 1. CINEMATIC EDITORIAL HERO (Delta Cafés Header Standard) */}
      <section
        data-bg-color="#2b1b14"
        data-ambient-color="rgba(255, 211, 0, 0.12)"
        data-theme-index="0"
        className="relative min-h-[96vh] flex items-center justify-center pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden transition-colors duration-1000"
      >
        {/* Full-bleed photography background */}
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.15, opacity: 0 }}
            animate={{ scale: 1.04, opacity: 0.38 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            src={IMAGES.heroBg}
            alt="InDining & Co. Modern Corporate Cafeteria"
            className="w-full h-full object-cover object-center filter brightness-[0.4] contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#2b1b14]/70 to-[#2b1b14]/50" />
        </div>

        {/* Ambient Breathing Lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[500px] bg-[#ffd300]/10 rounded-full blur-[170px] pointer-events-none delta-ambient-glow" />
        <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-[#cd3905]/10 rounded-full blur-[150px] pointer-events-none delta-ambient-glow" />

        <div className="relative z-10 max-w-6xl mx-auto text-center px-4">
          {/* Editorial Tagline Pill */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-[#181818]/90 border border-[#ffd300]/40 text-[#ffd300] text-xs font-feature mb-8 shadow-[0_0_25px_rgba(255,211,0,0.18)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#ffd300]" />
            <span>Where Memories Begin &bull; Hospitality & Cafeteria Management</span>
          </motion.div>

          {/* Monumental Headline mixing Serif and Italic */}
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-headline text-[#fcf3ed] leading-[1.0] tracking-tight mb-8"
          >
            More Than Dining.<br />
            <span className="mix-italic text-[#ffd300]">We're Creating Experiences.</span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg sm:text-xl md:text-2xl text-[#edd1bd]/90 font-light leading-relaxed max-w-3xl mx-auto mb-12"
          >
            Bringing people together through thoughtfully managed dining spaces, quality food services and memorable hospitality experiences.
          </motion.p>

          {/* Primary CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16"
          >
            <Link
              to="/services"
              className="btn-delta-yellow w-full sm:w-auto inline-flex items-center justify-center gap-3 px-9 py-4 rounded-full text-xs shadow-xl"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </Link>

            <Link
              to="/contact?type=partner"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-[#35221a] hover:border-[#ffd300] bg-[#181818]/85 hover:bg-[#181818] text-[#fcf3ed] px-8 py-4 rounded-full text-xs font-feature font-bold uppercase tracking-wider backdrop-blur-md transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg"
            >
              <span>Partner With Us</span>
              <ArrowUpRight className="w-4 h-4 text-[#ffd300]" />
            </Link>
          </motion.div>

          {/* Hero Feature Badges */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto pt-8 border-t border-[#35221a]/80 text-left"
          >
            <div className="bg-[#181818]/90 backdrop-blur-md border border-[#35221a] rounded-xl p-4 hover:border-[#ffd300]/50 transition-colors">
              <span className="text-[#ffd300] text-xs font-bold font-feature block mb-1">Corporate Campuses</span>
              <span className="text-[#edd1bd] text-xs font-light">Custom multi-shift dining</span>
            </div>
            <div className="bg-[#181818]/90 backdrop-blur-md border border-[#35221a] rounded-xl p-4 hover:border-[#ffd300]/50 transition-colors">
              <span className="text-[#ffd300] text-xs font-bold font-feature block mb-1">Universities</span>
              <span className="text-[#edd1bd] text-xs font-light">Vibrant communal dining</span>
            </div>
            <div className="bg-[#181818]/90 backdrop-blur-md border border-[#35221a] rounded-xl p-4 hover:border-[#ffd300]/50 transition-colors">
              <span className="text-[#ffd300] text-xs font-bold font-feature block mb-1">Digital Ordering</span>
              <span className="text-[#edd1bd] text-xs font-light">Zero-queue cafeteria tech</span>
            </div>
            <div className="bg-[#181818]/90 backdrop-blur-md border border-[#35221a] rounded-xl p-4 hover:border-[#ffd300]/50 transition-colors">
              <span className="text-[#ffd300] text-xs font-bold font-feature block mb-1">Safety First</span>
              <span className="text-[#edd1bd] text-xs font-light">HACCP & hygiene certified</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CONTINUOUS KINETIC TICKER */}
      <MarqueeTicker />

      {/* 3. SIGNATURE OFFERINGS CAROUSEL (Delta's products-carousel-infinite) */}
      <div
        data-bg-color="#221611"
        data-ambient-color="rgba(255, 211, 0, 0.08)"
        data-theme-index="1"
        className="transition-colors duration-1000"
      >
        <ProductsCarousel />
      </div>

      {/* 4. ASYMMETRICAL STORYTELLING & EDITORIAL GRID (Delta's history & photos-grid) */}
      <section
        data-bg-color="#231b16"
        data-ambient-color="rgba(205, 57, 5, 0.14)"
        data-theme-index="1"
        className="py-28 px-4 sm:px-6 lg:px-8 relative transition-colors duration-1000 border-b border-[#35221a]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Narrative */}
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-7"
            >
              <div className="flex items-center gap-3">
                <span className="tag-flag-red px-3 py-1 rounded-md text-[11px]">
                  Philosophy
                </span>
                <span className="text-xs uppercase tracking-widest font-feature text-[#ffd300]">
                  Where Memories Begin &bull; Hospitality Heritage
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-headline text-[#fcf3ed] leading-[1.12]">
                Dining spaces are where company cultures thrive and <span className="mix-italic text-[#ffd300]">lasting memories</span> begin.
              </h2>

              <p className="text-base sm:text-lg text-[#edd1bd]/90 leading-relaxed font-light">
                At InDining & Co., we view cafeterias not as transactional eating halls, but as the pulsating social heart of your organization. When thoughtfully curated, a dining hall elevates everyday morale, sparks serendipitous hallway meetings, and restores human connection.
              </p>

              <p className="text-sm sm:text-base text-[#edd1bd]/80 leading-relaxed font-light">
                We combine hotel-grade hospitality management, dietician-guided culinary curation, and modern digital ordering systems to operate seamless corporate and institutional cafeterias across India.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#ffd300] hover:text-[#ffe033] font-feature uppercase tracking-wider group"
                >
                  <span>Read Our Philosophy & Vision</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Editorial Photo Composition with Delta Tag Flags */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-3xl overflow-hidden border border-[#35221a] shadow-2xl group">
                <img
                  src={IMAGES.artisanMeal}
                  alt="Wholesome and vibrant dining spread"
                  className="w-full h-[480px] object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent opacity-80" />
                
                {/* Floating Flag */}
                <div className="absolute top-6 left-6">
                  <span className="tag-flag-red px-3.5 py-1.5 rounded-md text-xs shadow-lg">
                    Excellence
                  </span>
                </div>

                {/* Floating Editorial Quote Card */}
                <div className="absolute bottom-6 left-6 right-6 bg-[#181818]/95 backdrop-blur-md border border-[#35221a] p-6 rounded-2xl shadow-xl">
                  <p className="font-headline italic text-xl text-[#fcf3ed] mb-1">
                    "Where Memories Begin."
                  </p>
                  <span className="text-xs text-[#e3c1ad] font-feature">
                    The InDining Hospitality Standard
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. THE INTERACTIVE DINING CYCLE (Delta's coffee-cycle) */}
      <div
        data-bg-color="#142115"
        data-ambient-color="rgba(255, 211, 0, 0.1)"
        data-theme-index="2"
        className="transition-colors duration-1000"
      >
        <DiningCycle />
      </div>

      {/* 6. INTERACTIVE DINING MATCHER (Delta's quiz-wrapper) */}
      <div
        data-bg-color="#181818"
        data-ambient-color="rgba(255, 211, 0, 0.08)"
        data-theme-index="3"
        className="transition-colors duration-1000"
      >
        <DiningMatcher />
      </div>

      {/* 7. CORE SERVICES EDITORIAL GRID (Delta's coffee-journal) */}
      <section
        data-bg-color="#181818"
        data-ambient-color="rgba(231, 0, 37, 0.08)"
        data-theme-index="3"
        className="py-28 px-4 sm:px-6 lg:px-8 border-b border-[#35221a] transition-colors duration-1000"
      >
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="Our Services"
            badgeVariant="amber"
            title="Comprehensive Hospitality & Dining Capabilities"
            subtitle="From multi-station corporate dining halls to vibrant student food courts, explore our full spectrum of specialized culinary capabilities."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-16">
            {SERVICES.slice(0, 6).map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="card-delta rounded-2xl p-6 sm:p-8 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#231b16] border border-[#35221a] flex items-center justify-center group-hover:border-[#ffd300] transition-colors">
                        <Icon className="w-6 h-6 text-[#ffd300]" />
                      </div>
                      <span className="text-[11px] font-feature px-3 py-1 rounded-full bg-[#120a06] text-[#edd1bd] border border-[#35221a]">
                        {service.badge}
                      </span>
                    </div>

                    <h3 className="text-2xl font-headline text-[#fcf3ed] mb-3 group-hover:text-[#ffd300] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-sm text-[#edd1bd]/80 leading-relaxed mb-6 font-light">
                      {service.shortDesc}
                    </p>

                    <ul className="space-y-2.5 mb-6">
                      {service.capabilities.slice(0, 3).map((cap, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs text-[#e3c1ad]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#ffd300] shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#35221a] flex items-center justify-between">
                    <span className="text-xs text-[#e3c1ad]/70 font-feature">0{idx + 1} / 07</span>
                    <Link
                      to={`/services#${service.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ffd300] font-feature uppercase group-hover:translate-x-1.5 transition-transform"
                    >
                      <span>Explore Capability</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-14">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-[#181818] border border-[#35221a] hover:border-[#ffd300] text-[#fcf3ed] px-8 py-4 rounded-full text-xs font-feature font-bold uppercase tracking-wider transition-all hover:shadow-[0_0_20px_rgba(255,211,0,0.25)]"
            >
              <span>View All 7 Service Capabilities</span>
              <ArrowRight className="w-4 h-4 text-[#ffd300]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. DISTINCT SOLUTIONS: CORPORATE & EDUCATIONAL SHOWCASE */}
      <section
        data-bg-color="#231b16"
        data-ambient-color="rgba(245, 168, 0, 0.1)"
        data-theme-index="4"
        className="py-28 px-4 sm:px-6 lg:px-8 transition-colors duration-1000"
      >
        <div className="max-w-7xl mx-auto space-y-28">
          <SectionHeader
            badge="Two Distinct Sectors"
            badgeVariant="neutral"
            title="Specialized Environments. Purposeful Hospitality."
            subtitle="Corporate business parks and educational institutions have vastly different nutritional requirements and service tempos. We engineer distinct operational playbooks for both."
          />

          {/* Solution 1: Corporate Dining */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative order-2 lg:order-1"
            >
              <div className="relative rounded-3xl overflow-hidden border border-[#35221a] shadow-2xl group">
                <img
                  src={SOLUTIONS.corporate.image}
                  alt="Corporate and IT Park Dining"
                  className="w-full h-[480px] object-cover filter brightness-90 contrast-110 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120a06] via-transparent to-transparent opacity-85" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="btn-delta-yellow px-3 py-1 rounded-md text-[11px] mb-2 inline-block shadow-md">
                    Corporate Sector
                  </span>
                  <h4 className="text-3xl font-headline text-[#fcf3ed]">
                    High-Tech Business Parks & Corporate Campuses
                  </h4>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6 order-1 lg:order-2"
            >
              <span className="text-xs uppercase tracking-widest font-feature font-bold text-[#ffd300]">
                Solution Pillar 01
              </span>
              <h3 className="text-4xl sm:text-5xl font-headline text-[#fcf3ed] leading-tight">
                Corporate Dining Solutions
              </h3>
              <p className="text-base text-[#edd1bd]/90 leading-relaxed font-light">
                Elevating workplace dining for IT parks, multinational headquarters, and business campuses. From grab-and-go barista bars to rotational buffet cafeterias that accommodate flexible multi-shift working models.
              </p>

              <div className="space-y-3 pt-2">
                {SOLUTIONS.corporate.segments.slice(0, 3).map((seg, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-[#231b16] border border-[#35221a] p-4 rounded-xl hover:border-[#ffd300]/40 transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-[#ffd300] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-sm font-headline text-[#fcf3ed] block font-semibold">{seg.title}</strong>
                      <span className="text-xs text-[#edd1bd]/80 font-light">{seg.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link
                  to="/solutions#corporate"
                  className="btn-delta-yellow inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs shadow-md"
                >
                  <span>Explore Corporate Dining</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Solution 2: Educational Dining */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="text-xs uppercase tracking-widest font-feature font-bold text-[#ffd300]">
                Solution Pillar 02
              </span>
              <h3 className="text-4xl sm:text-5xl font-headline text-[#fcf3ed] leading-tight">
                Educational Dining Solutions
              </h3>
              <p className="text-base text-[#edd1bd]/90 leading-relaxed font-light">
                Wholesome, student-centered cafeteria management for universities and colleges. We nurture academic community vitality through nutritious comfort cuisine, continuous serving hours, and vibrant communal gathering zones.
              </p>

              <div className="space-y-3 pt-2">
                {SOLUTIONS.educational.segments.slice(0, 3).map((seg, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-[#231b16] border border-[#35221a] p-4 rounded-xl hover:border-[#ffd300]/40 transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-[#ffd300] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-sm font-headline text-[#fcf3ed] block font-semibold">{seg.title}</strong>
                      <span className="text-xs text-[#edd1bd]/80 font-light">{seg.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link
                  to="/solutions#educational"
                  className="btn-delta-yellow inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs shadow-md"
                >
                  <span>Explore Educational Dining</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-3xl overflow-hidden border border-[#35221a] shadow-2xl group">
                <img
                  src={SOLUTIONS.educational.image}
                  alt="Educational and University Campus Dining"
                  className="w-full h-[480px] object-cover filter brightness-90 contrast-110 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120a06] via-transparent to-transparent opacity-85" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="btn-delta-yellow px-3 py-1 rounded-md text-[11px] mb-2 inline-block shadow-md">
                    Higher Education
                  </span>
                  <h4 className="text-3xl font-headline text-[#fcf3ed]">
                    Universities, Institutes & Student Food Plazas
                  </h4>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 9. WHY CHOOSE INDINING & CO. (Institutional Standards) */}
      <section
        data-bg-color="#142115"
        data-ambient-color="rgba(41, 109, 16, 0.12)"
        data-theme-index="5"
        className="py-28 px-4 sm:px-6 lg:px-8 border-y border-[#35221a] transition-colors duration-1000"
      >
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="The InDining Standard"
            badgeVariant="amber"
            title="Why Institutional Leaders Choose InDining & Co."
            subtitle="We blend hospitality warmth with strict institutional operational discipline to guarantee safety, quality, and guest delight."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="card-delta p-7 rounded-2xl"
            >
              <div className="w-12 h-12 rounded-xl bg-[#231b16] border border-[#35221a] flex items-center justify-center text-[#ffd300] mb-5">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-headline text-[#fcf3ed] mb-2">HACCP & Hygiene Audits</h4>
              <p className="text-xs text-[#edd1bd]/80 leading-relaxed font-light">
                Systematic daily temperature logging, cold chain verification, and independent microbiology lab checks.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="card-delta p-7 rounded-2xl"
            >
              <div className="w-12 h-12 rounded-xl bg-[#231b16] border border-[#35221a] flex items-center justify-center text-[#ffd300] mb-5">
                <Smartphone className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-headline text-[#fcf3ed] mb-2">Digital Cafeteria Stack</h4>
              <p className="text-xs text-[#edd1bd]/80 leading-relaxed font-light">
                Mobile pre-ordering, self-checkout kiosks, and live kitchen displays designed to eliminate peak lunch queues.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="card-delta p-7 rounded-2xl"
            >
              <div className="w-12 h-12 rounded-xl bg-[#231b16] border border-[#35221a] flex items-center justify-center text-[#ffd300] mb-5">
                <Utensils className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-headline text-[#fcf3ed] mb-2">Nutritional Balance</h4>
              <p className="text-xs text-[#edd1bd]/80 leading-relaxed font-light">
                Chef-crafted recipes reviewed by clinical dieticians to ensure balanced carbs, clean proteins, and wholesome satiety.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="card-delta p-7 rounded-2xl"
            >
              <div className="w-12 h-12 rounded-xl bg-[#231b16] border border-[#35221a] flex items-center justify-center text-[#ffd300] mb-5">
                <Award className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-headline text-[#fcf3ed] mb-2">Hospitality-Trained Staff</h4>
              <p className="text-xs text-[#edd1bd]/80 leading-relaxed font-light">
                Our front-of-house teams receive continuous training in courteous guest etiquette, allergy alerts, and prompt service.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 10. SUSTAINABILITY & KITCHEN ETHICS (Delta's sustainability) */}
      <section
        data-bg-color="#181818"
        data-ambient-color="rgba(205, 57, 5, 0.1)"
        data-theme-index="3"
        className="py-28 px-4 sm:px-6 lg:px-8 transition-colors duration-1000"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-6"
            >
              <span className="text-xs uppercase tracking-widest font-feature font-bold text-[#ffd300]">
                Our Culinary Craft
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-headline text-[#fcf3ed] leading-tight">
                Authentic Ingredients. Uncompromising <span className="mix-italic text-[#ffd300]">Kitchen Ethics</span>.
              </h2>
              <p className="text-base text-[#edd1bd]/90 leading-relaxed font-light">
                Hospitality begins behind the counter. We build transparent supply chain partnerships with certified farm collectives, local flour mills, and quality dairy producers to guarantee freshness.
              </p>
              
              <div className="space-y-4 pt-2">
                <div className="border-l-2 border-[#ffd300] pl-4 space-y-1">
                  <h4 className="text-sm font-bold text-[#fcf3ed] font-feature uppercase tracking-wider">Zero Artificial Additives</h4>
                  <p className="text-xs text-[#edd1bd]/80 font-light">We ban artificial food coloring and synthetic taste enhancers in all institutional kitchens.</p>
                </div>
                <div className="border-l-2 border-[#ffd300] pl-4 space-y-1">
                  <h4 className="text-sm font-bold text-[#fcf3ed] font-feature uppercase tracking-wider">Sustainable Procurement</h4>
                  <p className="text-xs text-[#edd1bd]/80 font-light">Locally sourced seasonal vegetables, responsible cooking oils, and minimal single-use plastics.</p>
                </div>
                <div className="border-l-2 border-[#ffd300] pl-4 space-y-1">
                  <h4 className="text-sm font-bold text-[#fcf3ed] font-feature uppercase tracking-wider">Culinary Diversity</h4>
                  <p className="text-xs text-[#edd1bd]/80 font-light">Pan-Indian traditional home styles, comforting Asian woks, Mediterranean deli counters, and wellness bowls.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 grid grid-cols-2 gap-4"
            >
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden border border-[#35221a] h-56 sm:h-64 group">
                  <img src={IMAGES.chefPrep} alt="Chef plating fresh dish" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="rounded-2xl overflow-hidden border border-[#35221a] h-40 sm:h-48 group">
                  <img src={IMAGES.coffeeCraft} alt="Specialty coffee barista" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden border border-[#35221a] h-40 sm:h-48 group">
                  <img src={IMAGES.freshProduce} alt="Farm fresh vegetables" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="rounded-2xl overflow-hidden border border-[#35221a] h-56 sm:h-64 group">
                  <img src={IMAGES.gourmetBowl} alt="Nutritious artisan bowl" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 11. PARTNERSHIP CTA BANNER */}
      <CtaBanner
        badge="Institutional Partnership"
        title="Elevate Your Campus Dining Destination"
        subtitle="Bring InDining & Co.'s trusted management, certified culinary standards, and digital cafeteria technology to your facility."
      />

      {/* 12. CONTACT SECTION EMBEDDED */}
      <section
        data-bg-color="#120a06"
        data-ambient-color="rgba(255, 211, 0, 0.08)"
        data-theme-index="6"
        className="py-24 px-4 sm:px-6 lg:px-8 border-t border-[#35221a] transition-colors duration-1000"
      >
        <div className="max-w-5xl mx-auto">
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
