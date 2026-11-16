import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Sparkles, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IMAGES } from '../data/assets';

const OFFERINGS = [
  {
    id: 'executive',
    title: 'Executive Boardroom Hospitality',
    italicWord: 'Prestige',
    category: 'Corporate HQs',
    tagColor: '#ffd300',
    desc: 'Fine hospitality dining, bespoke tasting menus, and discreet VIP service for leadership boardrooms and client delegations.',
    metric: 'Bespoke Plating',
    image: IMAGES.executiveLounge,
  },
  {
    id: 'campus',
    title: 'Collegiate Vitality & Wellness Bowls',
    italicWord: 'Nutrition',
    category: 'Higher Education',
    tagColor: '#e70025',
    desc: 'Nutrient-dense hot grain bowls, protein grills, and fresh regional comfort recipes formulated for academic stamina.',
    metric: '100% Wholesome',
    image: IMAGES.gourmetBowl,
  },
  {
    id: 'coffee',
    title: 'Artisanal Roastery & Espresso Lounge',
    italicWord: 'Craft',
    category: 'Workplace Coffee',
    tagColor: '#cd3905',
    desc: 'Specialty coffee bars operated by certified baristas, pairing single-origin roasts with freshly baked artisanal pastries.',
    metric: 'Single Origin',
    image: IMAGES.coffeeCraft,
  },
  {
    id: 'night',
    title: '24/7 Tech Park Night Cafés',
    italicWord: 'Always Open',
    category: 'IT Business Parks',
    tagColor: '#ffd300',
    desc: 'Continuous midnight culinary stations serving fresh hot meals, energizing brews, and healthy snacks for multi-shift teams.',
    metric: '24/7 Shifts',
    image: IMAGES.corporateDining,
  },
  {
    id: 'foodhall',
    title: 'Centralized Multi-Brand Food Courts',
    italicWord: 'Variety',
    category: 'Commercial SEZs',
    tagColor: '#e70025',
    desc: 'Curated multi-counter food halls featuring regional staples, Asian woks, Mediterranean stations, and street delicacies.',
    metric: '12+ Cuisines',
    image: IMAGES.heroBg,
  },
  {
    id: 'market',
    title: 'Smart Grab-and-Go Micro Markets',
    italicWord: 'Zero Wait',
    category: 'Digital Dining',
    tagColor: '#ffd300',
    desc: 'Unmanned automated kiosks stocked with chef-curated salads, pressed juices, wraps, and wholesome snacks with RFID tap checkout.',
    metric: '< 30 Seconds',
    image: IMAGES.smartCounter,
  },
];

export default function ProductsCarousel() {
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const offset = direction === 'left' ? -420 : 420;
      scrollContainerRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8 border-b border-[#35221a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header row with arrows */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="tag-flag-red px-3 py-1 rounded text-[11px]">
                Portfolio
              </span>
              <span className="text-xs uppercase tracking-widest font-feature text-[#ffd300] font-bold">
                Signature Food Concepts
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-headline text-[#fcf3ed] leading-[1.08]">
              Curated Dining Formats for <span className="mix-italic text-[#ffd300]">Every Campus</span>.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border border-[#35221a] bg-[#181818] hover:border-[#ffd300] text-[#fcf3ed] flex items-center justify-center transition-all cursor-pointer shadow-md hover:shadow-[0_0_15px_rgba(255,211,0,0.2)]"
              aria-label="Previous slide"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border border-[#35221a] bg-[#181818] hover:border-[#ffd300] text-[#fcf3ed] flex items-center justify-center transition-all cursor-pointer shadow-md hover:shadow-[0_0_15px_rgba(255,211,0,0.2)]"
              aria-label="Next slide"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel Track */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-8 pt-2 scroll-smooth no-scrollbar select-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {OFFERINGS.map((item, idx) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="min-w-[320px] sm:min-w-[380px] lg:min-w-[420px] card-delta rounded-3xl overflow-hidden flex flex-col justify-between flex-shrink-0 group"
            >
              <div className="p-7 sm:p-8">
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="px-3 py-1 rounded-md text-[11px] font-feature font-bold uppercase tracking-wider"
                    style={{
                      backgroundColor: `${item.tagColor}15`,
                      color: item.tagColor,
                      border: `1px solid ${item.tagColor}40`,
                    }}
                  >
                    {item.category}
                  </span>
                  <span className="text-xs font-feature text-[#e3c1ad]/60">
                    0{idx + 1} / 06
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-headline text-[#fcf3ed] leading-snug mb-3 group-hover:text-[#ffd300] transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-[#edd1bd]/80 font-light leading-relaxed mb-6">
                  {item.desc}
                </p>

                <div className="pt-2">
                  <span className="text-xs font-feature font-bold text-[#ffd300] uppercase tracking-wider block mb-1">
                    Signature Standard:
                  </span>
                  <span className="text-sm font-headline italic text-[#fcf3ed]">
                    {item.metric}
                  </span>
                </div>
              </div>

              {/* Card Image */}
              <div className="h-56 sm:h-64 w-full relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-5 right-5">
                  <Link
                    to="/solutions"
                    className="w-10 h-10 rounded-full bg-[#181818]/90 border border-[#35221a] group-hover:border-[#ffd300] text-[#ffd300] flex items-center justify-center transition-all shadow-lg"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

