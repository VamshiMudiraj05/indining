import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  Building2,
  Layers
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import CtaBanner from '../components/CtaBanner';
import { SERVICES } from '../data/servicesData';

export default function Services() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.replace('#', ''));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
      }
    }
  }, [location.hash]);

  return (
    <div className="pt-24 pb-16 space-y-24">
      {/* HERO SECTION */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#2B1B14] overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 text-xs uppercase tracking-widest font-semibold font-feature rounded-full bg-[#F5A800]/15 text-[#F5A800] border border-[#F5A800]/30">
            Our Service Capabilities
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-headline text-[#FCF3ED] leading-tight">
            Specialized Food Services & Institutional Management
          </h1>

          <p className="text-lg sm:text-xl text-[#EDD1BD]/90 font-light leading-relaxed max-w-3xl mx-auto">
            Explore our seven core capabilities designed to meet the rigorous demands of modern corporate headquarters, IT business parks, and university campuses.
          </p>

          {/* Quick jump navigation chips */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
            {SERVICES.map((srv) => (
              <a
                key={srv.id}
                href={`#${srv.id}`}
                className="px-3 py-1.5 rounded-full text-xs font-feature font-medium bg-[#141414] border border-[#35221A] text-[#EDD1BD] hover:text-[#F5A800] hover:border-[#F5A800]/50 transition-all"
              >
                {srv.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* DETAILED SERVICES EDITORIAL LIST */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-28">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-32 pt-6"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center`}>
                  {/* Photo Section */}
                  <div className={`lg:col-span-6 relative ${isEven ? 'order-1 lg:order-1' : 'order-1 lg:order-2'}`}>
                    <div className="relative rounded-3xl overflow-hidden border border-[#35221A] shadow-2xl group">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-[400px] sm:h-[480px] object-cover filter brightness-95 contrast-110 group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-85" />
                      
                      {/* Floating Badge */}
                      <div className="absolute top-6 left-6">
                        <span className="px-3.5 py-1.5 rounded-full bg-[#141414]/90 backdrop-blur-md border border-[#F5A800]/40 text-[#F5A800] text-xs font-semibold uppercase tracking-wider font-feature">
                          0{index + 1} &bull; {service.badge}
                        </span>
                      </div>

                      {/* Floating Sector Target */}
                      <div className="absolute bottom-6 left-6 right-6 bg-[#141414]/90 backdrop-blur-md border border-[#35221A] p-4 rounded-xl">
                        <span className="text-[11px] uppercase tracking-wider font-semibold text-[#F5A800] block font-feature mb-0.5">
                          Target Environments
                        </span>
                        <p className="text-xs text-[#EDD1BD]">
                          {service.audience}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Content Narrative Section */}
                  <div className={`lg:col-span-6 space-y-6 ${isEven ? 'order-2 lg:order-2' : 'order-2 lg:order-1'}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#141414] border border-[#35221A] flex items-center justify-center text-[#F5A800]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs uppercase tracking-widest font-semibold text-[#F5A800] font-feature">
                        Service Capability 0{index + 1}
                      </span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-headline text-[#FCF3ED] leading-tight">
                      {service.title}
                    </h2>

                    <p className="text-base sm:text-lg text-[#EDD1BD] leading-relaxed">
                      {service.shortDesc}
                    </p>

                    <p className="text-sm text-[#EDD1BD]/80 leading-relaxed">
                      {service.fullDesc}
                    </p>

                    {/* Capabilities Checklist */}
                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs uppercase tracking-wider font-bold text-[#FCF3ED] font-feature">
                        Operational Scope & Capabilities:
                      </h4>
                      <div className="space-y-2.5">
                        {service.capabilities.map((cap, i) => (
                          <div key={i} className="flex items-start gap-3 bg-[#141414] border border-[#35221A] p-3 rounded-xl">
                            <CheckCircle2 className="w-4 h-4 text-[#F5A800] shrink-0 mt-0.5" />
                            <span className="text-xs sm:text-sm text-[#EDD1BD]/90">{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 flex items-center gap-4">
                      <Link
                        to={`/contact?type=${service.id === 'institutional' ? 'educational' : 'corporate'}`}
                        className="inline-flex items-center gap-2 bg-[#F5A800] hover:bg-[#ffb414] text-[#141414] px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider font-feature transition-all shadow-md"
                      >
                        <span>Consult on {service.title}</span>
                        <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA BANNER */}
      <CtaBanner
        badge="Tailored RFP & Proposals"
        title="Need a Customized Cafeteria Management Blueprint?"
        subtitle="Our institutional advisory group prepares detailed operational feasibility studies, layout recommendations, and commercial models."
      />
    </div>
  );
}

