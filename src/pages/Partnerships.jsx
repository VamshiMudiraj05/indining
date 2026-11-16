import React from 'react';
import { Link } from 'react-router-dom';
import {
  Handshake,
  Building2,
  GraduationCap,
  Store,
  ChefHat,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  PieChart
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import CtaBanner from '../components/CtaBanner';
import ContactForm from '../components/ContactForm';
import { IMAGES } from '../data/assets';

export default function Partnerships() {
  const partnerProfiles = [
    {
      id: 'food-brands',
      title: 'Food Brands & Specialty Concepts',
      desc: 'Gain prime counter locations inside closed-loop corporate campuses and universities with predictable, loyal daily footfall.',
      icon: Store,
      points: [
        'Turnkey counter infrastructure with exhaust, gas, and power compliance',
        'Direct access to thousands of daily tech professionals and students',
        'Centralized POS and automated daily sales settlement systems',
        'Joint promotional calendar and seasonal festival participation',
      ],
      idealFor: 'Regional QSRs, Healthy Salad Concepts, Artisan Bakeries, Beverage Outlets',
    },
    {
      id: 'restaurant-operators',
      title: 'Restaurant Operators & Cloud Kitchens',
      desc: 'Expand your hospitality footprint into high-density institutional catering without excessive high-street retail overheads.',
      icon: ChefHat,
      points: [
        'Low upfront real estate risk with revenue-share commercial models',
        'Predictable weekday meal volumes and corporate banquet orders',
        'Shared facility management: common bussing, warewashing, and waste handling',
        'Marketing support across campus digital ordering channels',
      ],
      idealFor: 'Regional Cuisines, Asian Woks, Gourmet Biryanis, Continental Cafés',
    },
    {
      id: 'food-vendors',
      title: 'Food Vendors & Raw Material Suppliers',
      desc: 'Supply farm-fresh agricultural produce, dairy, bakery staples, and eco-packaging to our managed institutional network.',
      icon: TrendingUp,
      points: [
        'Guaranteed long-term institutional procurement contracts',
        'Prompt, structured invoice settlement cycles',
        'Collaborative quality improvement programs aligned with HACCP standards',
        'Direct farm-to-campus supply chain transparency',
      ],
      idealFor: 'Dairy Cooperatives, Organic Farmers, Certified Spice & Grain Suppliers',
    },
    {
      id: 'property-owners',
      title: 'Corporate Property Owners & Developers',
      desc: 'Transform your commercial park or office tower cafeteria into an asset that drives higher tenant retention and campus vitality.',
      icon: Building2,
      points: [
        'Turnkey master-tenant and facility management services',
        'Strict health, safety, and fire compliance stewardship',
        'Data-driven vendor mix curation tailored to tenant employee demographics',
        'Enhanced property valuation through superior tenant amenities',
      ],
      idealFor: 'IT Park Developers, Commercial Real Estate REITs, Business Park Managers',
    },
    {
      id: 'institutions',
      title: 'Educational Institutions & Universities',
      desc: 'Entrust your dining halls to a professional partner that treats student nutrition, kitchen hygiene, and cultural warmth with devotion.',
      icon: GraduationCap,
      points: [
        'Dietician-certified balanced meal plans supporting academic stamina',
        'Multi-regional home-style menus for diverse residential student bodies',
        'Transparent operations with student dining committee participation',
        'Continuous cafeteria uptime during late-night study hours and exam cycles',
      ],
      idealFor: 'Private Universities, Residential Colleges, Autonomous Higher Ed Campuses',
    },
  ];

  return (
    <div className="pt-24 pb-16 space-y-24">
      {/* HERO SECTION */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#2B1B14] overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 text-xs uppercase tracking-widest font-semibold font-feature rounded-full bg-[#F5A800]/15 text-[#F5A800] border border-[#F5A800]/30">
            Collaborative Ecosystem
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-headline text-[#FCF3ED] leading-tight">
            Partner With InDining & Co.
          </h1>

          <p className="text-lg sm:text-xl text-[#EDD1BD]/90 font-light leading-relaxed max-w-3xl mx-auto">
            We build collaborative partnerships with food brands, restaurant operators, suppliers, commercial property developers, and educational institutions.
          </p>

          <div className="pt-4">
            <a
              href="#inquiry"
              className="inline-flex items-center gap-2 bg-[#F5A800] hover:bg-[#ffb414] text-[#141414] px-8 py-3.5 rounded-full text-xs uppercase tracking-wider font-bold font-feature shadow-lg transition-all"
            >
              <span>Submit Partnership Inquiry</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>
        </div>
      </section>

      {/* WHY PARTNER WITH US */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#141414] border border-[#35221A] p-8 rounded-2xl">
              <div className="w-10 h-10 rounded-xl bg-[#2B1B14] border border-[#35221A] flex items-center justify-center text-[#F5A800] mb-4">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-headline text-[#FCF3ED] mb-2">Captive High-Volume Audience</h3>
              <p className="text-xs text-[#EDD1BD]/80 leading-relaxed">
                Reach thousands of engineers, business leaders, and students in controlled corporate and campus facilities every weekday.
              </p>
            </div>

            <div className="bg-[#141414] border border-[#35221A] p-8 rounded-2xl">
              <div className="w-10 h-10 rounded-xl bg-[#2B1B14] border border-[#35221A] flex items-center justify-center text-[#F5A800] mb-4">
                <PieChart className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-headline text-[#FCF3ED] mb-2">Transparent Commercial Models</h3>
              <p className="text-xs text-[#EDD1BD]/80 leading-relaxed">
                Fair revenue-share or structured lease agreements with real-time POS analytics and timely settlements.
              </p>
            </div>

            <div className="bg-[#141414] border border-[#35221A] p-8 rounded-2xl">
              <div className="w-10 h-10 rounded-xl bg-[#2B1B14] border border-[#35221A] flex items-center justify-center text-[#F5A800] mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-headline text-[#FCF3ED] mb-2">Hospitality Stewardship</h3>
              <p className="text-xs text-[#EDD1BD]/80 leading-relaxed">
                We handle common seating, waste recycling, pest control, and guest feedback so you can focus entirely on your craft.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNER PROFILES */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <SectionHeader
            badge="Partner Tracks"
            badgeVariant="amber"
            title="Opportunities Tailored to Your Organization"
            subtitle="Explore how your brand, property, or institution can benefit from our integrated food services platform."
          />

          <div className="space-y-8">
            {partnerProfiles.map((profile, idx) => {
              const Icon = profile.icon;
              return (
                <div
                  key={profile.id}
                  className="bg-[#141414] border border-[#35221A] hover:border-[#F5A800]/50 rounded-3xl p-6 sm:p-10 transition-all shadow-xl"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-5 space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-[#2B1B14] border border-[#35221A] flex items-center justify-center text-[#F5A800]">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] uppercase tracking-wider font-semibold text-[#F5A800] font-feature">
                        Track 0{idx + 1}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-headline text-[#FCF3ED]">
                        {profile.title}
                      </h3>
                      <p className="text-sm text-[#EDD1BD]/85 leading-relaxed">
                        {profile.desc}
                      </p>
                      <div className="pt-2">
                        <span className="text-xs text-[#E3C1AD] block font-feature uppercase tracking-wider mb-1">
                          Ideal Fit For:
                        </span>
                        <p className="text-xs text-[#FCF3ED] font-medium bg-[#1e130c] p-2.5 rounded-lg border border-[#35221A]">
                          {profile.idealFor}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-7 bg-[#1e130c] border border-[#35221A] p-6 sm:p-8 rounded-2xl space-y-4">
                      <h4 className="text-xs uppercase tracking-wider font-bold text-[#FCF3ED] font-feature">
                        What InDining & Co. Provides:
                      </h4>
                      <div className="space-y-3">
                        {profile.points.map((pt, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <CheckCircle2 className="w-4 h-4 text-[#F5A800] shrink-0 mt-0.5" />
                            <span className="text-xs sm:text-sm text-[#EDD1BD]/90 leading-relaxed">{pt}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-[#35221A]/80 flex justify-end">
                        <a
                          href="#inquiry"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F5A800] hover:text-[#ffb414] uppercase tracking-wider font-feature"
                        >
                          <span>Apply For This Track</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PARTNERSHIP ENQUIRY FORM ANCHOR */}
      <section id="inquiry" className="px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            badge="Direct Application"
            badgeVariant="amber"
            title="Initiate a Partnership Conversation"
            subtitle="Share your brand details or institutional profile. Our vendor alliance team reviews submissions weekly."
            className="mb-10"
          />

          <ContactForm />
        </div>
      </section>

      {/* CTA BANNER */}
      <CtaBanner
        badge="Property Management"
        title="Are You a Corporate Campus Developer?"
        subtitle="Schedule an onsite architectural walkthrough to analyze footfall flow, mechanical requirements, and master cafeteria lease options."
      />
    </div>
  );
}

