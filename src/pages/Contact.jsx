import React from 'react';
import { Mail, Phone, MapPin, Clock, ShieldCheck, HeartHandshake, Building2, CheckCircle2 } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import SectionHeader from '../components/SectionHeader';

export default function Contact() {
  return (
    <div className="pt-24 pb-16 space-y-20">
      {/* HERO SECTION */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 bg-[#2B1B14] overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 text-xs uppercase tracking-widest font-semibold font-feature rounded-full bg-[#F5A800]/15 text-[#F5A800] border border-[#F5A800]/30">
            Institutional Desk
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-headline text-[#FCF3ED] leading-tight">
            Connect With InDining & Co.
          </h1>

          <p className="text-lg sm:text-xl text-[#EDD1BD]/90 font-light leading-relaxed max-w-2xl mx-auto">
            Whether preparing an institutional dining tender, upgrading corporate cafeterias, or exploring food brand alliances, our leadership team is ready to assist.
          </p>
        </div>
      </section>

      {/* MAIN CONTACT LAYOUT */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left: Contact Info & Institutional Details */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs uppercase tracking-widest font-semibold text-[#F5A800] font-feature">
                  Direct Inquiries
                </span>
                <h3 className="text-2xl sm:text-3xl font-headline text-[#FCF3ED] mt-1 mb-4">
                  Hospitality & Cafeteria Management Office
                </h3>
                <p className="text-sm text-[#EDD1BD]/85 leading-relaxed">
                  We work closely with corporate administration teams, facility directors, university deans, and campus real estate developers.
                </p>
              </div>

              {/* Direct Info Cards */}
              <div className="space-y-4">
                <div className="bg-[#141414] border border-[#35221A] p-5 rounded-2xl flex items-start gap-4 hover:border-[#F5A800]/40 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-[#2B1B14] border border-[#35221A] flex items-center justify-center text-[#F5A800] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-[#E3C1AD] uppercase tracking-wider font-feature block mb-0.5">Corporate & RFPs</span>
                    <a href="mailto:partnerships@indining.co" className="text-sm font-semibold text-[#FCF3ED] hover:text-[#F5A800] transition-colors">
                      partnerships@indining.co
                    </a>
                    <p className="text-xs text-[#EDD1BD]/70 mt-1">General inquiries and institutional tender requests</p>
                  </div>
                </div>

                <div className="bg-[#141414] border border-[#35221A] p-5 rounded-2xl flex items-start gap-4 hover:border-[#F5A800]/40 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-[#2B1B14] border border-[#35221A] flex items-center justify-center text-[#F5A800] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-[#E3C1AD] uppercase tracking-wider font-feature block mb-0.5">Institutional Hotline</span>
                    <a href="tel:+918000463464" className="text-sm font-semibold text-[#FCF3ED] hover:text-[#F5A800] transition-colors">
                      +91 (0) 800-INDINING / +91 (0) 40-2345-6789
                    </a>
                    <p className="text-xs text-[#EDD1BD]/70 mt-1">Mon – Fri: 8:30 AM to 6:30 PM IST</p>
                  </div>
                </div>

                <div className="bg-[#141414] border border-[#35221A] p-5 rounded-2xl flex items-start gap-4 hover:border-[#F5A800]/40 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-[#2B1B14] border border-[#35221A] flex items-center justify-center text-[#F5A800] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-[#E3C1AD] uppercase tracking-wider font-feature block mb-0.5">Registered Office</span>
                    <p className="text-sm font-medium text-[#FCF3ED]">
                      InDining & Co. Hospitality Management Private Limited
                    </p>
                    <p className="text-xs text-[#EDD1BD]/80 mt-1 leading-relaxed">
                      Tower 3, Financial District, Nanakramguda, Gachibowli, Hyderabad, Telangana 500032, India
                    </p>
                  </div>
                </div>
              </div>

              {/* Operating Standards Notice */}
              <div className="bg-[#142115] border border-[#35221A] p-5 rounded-2xl space-y-3">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#F5A800] font-feature">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Institutional Service Level Commitments</span>
                </div>
                <p className="text-xs text-[#EDD1BD]/85 leading-relaxed">
                  All requests for cafeteria assessments receive an initial technical feasibility response within 48 business hours. We sign mutual NDAs before reviewing institutional floor plans and demographic forecasts.
                </p>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

          </div>
        </div>
      </section>

      {/* MAP / REGIONAL SERVICING FOOTPRINT */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-[#141414] border border-[#35221A] rounded-3xl p-8 sm:p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <span className="text-xs uppercase tracking-widest font-semibold text-[#F5A800] font-feature block mb-2">
                Operational Reach
              </span>
              <h4 className="text-2xl font-headline text-[#FCF3ED] mb-3">
                Regional Hubs
              </h4>
              <p className="text-xs text-[#EDD1BD]/80 leading-relaxed">
                Operating centralized kitchen auditoriums and regional facility dispatch hubs across key metropolitan and tier-1 IT corridors.
              </p>
            </div>

            <div className="space-y-3 border-l border-[#35221A] pl-6">
              <h5 className="text-sm font-bold text-[#FCF3ED] font-feature uppercase tracking-wider">South India Operations</h5>
              <p className="text-xs text-[#EDD1BD]/80 leading-relaxed">
                Hyderabad (HQ) &bull; Bengaluru (Electronic City & Whitefield) &bull; Chennai (OMR IT Corridor)
              </p>
            </div>

            <div className="space-y-3 border-l border-[#35221A] pl-6">
              <h5 className="text-sm font-bold text-[#FCF3ED] font-feature uppercase tracking-wider">West & North Regional Desks</h5>
              <p className="text-xs text-[#EDD1BD]/80 leading-relaxed">
                Pune (Hinjawadi) &bull; Mumbai (BKC & Navi Mumbai) &bull; Delhi NCR (Gurugram & Noida)
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

