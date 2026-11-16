import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight, ShieldCheck, Award, HeartHandshake } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#120a06] border-t border-[#35221a] text-[#edd1bd] relative overflow-hidden">
      {/* Subtle ambient light */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#ffd300]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#e70025]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-[#35221a]/80">
          
          {/* Brand Column (Col 1-4) */}
          <div className="lg:col-span-4 space-y-6">
            <Logo size="lg" link={true} />
            
            <p className="text-[#edd1bd]/90 text-sm leading-relaxed max-w-sm font-light">
              InDining & Co. is a premier food services, hospitality, and institutional cafeteria management partner. We curate nourishing, tech-enabled, and vibrant dining experiences for corporate tech parks, headquarters, and university campuses.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs text-[#e3c1ad]">
                <ShieldCheck className="w-4 h-4 text-[#ffd300] shrink-0" />
                <span>Rigorous Food Safety, ISO 22000 & HACCP Compliant Audits</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#e3c1ad]">
                <HeartHandshake className="w-4 h-4 text-[#ffd300] shrink-0" />
                <span>Institutional Transparency & Vendor Management</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#e3c1ad]">
                <Award className="w-4 h-4 text-[#ffd300] shrink-0" />
                <span>Hospitality-First Staffing & Service Standards</span>
              </div>
            </div>
          </div>

          {/* Services Column (Col 5-7) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-bold text-[#ffd300] font-feature">
              Core Capabilities
            </h4>
            <ul className="space-y-3 text-sm font-light">
              <li>
                <Link to="/services#cafeteria" className="hover:text-[#fcf3ed] hover:translate-x-1.5 transition-all inline-block">
                  Cafeteria Management
                </Link>
              </li>
              <li>
                <Link to="/services#corporate" className="hover:text-[#fcf3ed] hover:translate-x-1.5 transition-all inline-block">
                  Corporate Food Services
                </Link>
              </li>
              <li>
                <Link to="/services#institutional" className="hover:text-[#fcf3ed] hover:translate-x-1.5 transition-all inline-block">
                  Institutional Dining Management
                </Link>
              </li>
              <li>
                <Link to="/services#foodcourt" className="hover:text-[#fcf3ed] hover:translate-x-1.5 transition-all inline-block">
                  Food Court Management
                </Link>
              </li>
              <li>
                <Link to="/services#vendors" className="hover:text-[#fcf3ed] hover:translate-x-1.5 transition-all inline-block">
                  Vendor & Brand Partnerships
                </Link>
              </li>
              <li>
                <Link to="/services#hygiene" className="hover:text-[#fcf3ed] hover:translate-x-1.5 transition-all inline-block">
                  Food Quality & Hygiene Audits
                </Link>
              </li>
              <li>
                <Link to="/services#digital" className="hover:text-[#fcf3ed] hover:translate-x-1.5 transition-all inline-block">
                  Digital Dining Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions & Quick Links (Col 8-9) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-bold text-[#ffd300] font-feature">
              Solutions & Sectors
            </h4>
            <ul className="space-y-3 text-sm font-light">
              <li>
                <Link to="/solutions#corporate" className="hover:text-[#fcf3ed] transition-colors">
                  Corporate & IT Parks
                </Link>
              </li>
              <li>
                <Link to="/solutions#educational" className="hover:text-[#fcf3ed] transition-colors">
                  Higher Education & Colleges
                </Link>
              </li>
              <li>
                <Link to="/solutions#executive" className="hover:text-[#fcf3ed] transition-colors">
                  Executive Hospitality
                </Link>
              </li>
              <li>
                <Link to="/partnerships" className="hover:text-[#fcf3ed] transition-colors">
                  Food Brand Onboarding
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#fcf3ed] transition-colors">
                  Our Story & Mission
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#fcf3ed] transition-colors">
                  Contact Institutional Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details (Col 10-12) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-bold text-[#ffd300] font-feature">
              Institutional Inquiries
            </h4>
            <p className="text-xs text-[#e3c1ad] leading-relaxed font-light">
              Partner with InDining & Co. to elevate your campus dining standard.
            </p>

            <div className="space-y-3 pt-1 text-sm">
              <a
                href="mailto:partnerships@indining.co"
                className="flex items-center gap-3 text-[#edd1bd] hover:text-[#ffd300] transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#181818] border border-[#35221a] flex items-center justify-center group-hover:border-[#ffd300]">
                  <Mail className="w-4 h-4 text-[#ffd300]" />
                </div>
                <span className="text-xs truncate">partnerships@indining.co</span>
              </a>

              <a
                href="tel:+918000463464"
                className="flex items-center gap-3 text-[#edd1bd] hover:text-[#ffd300] transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#181818] border border-[#35221a] flex items-center justify-center group-hover:border-[#ffd300]">
                  <Phone className="w-4 h-4 text-[#ffd300]" />
                </div>
                <span className="text-xs">+91 (0) 800-INDINING</span>
              </a>

              <div className="flex items-start gap-3 text-xs text-[#e3c1ad]">
                <div className="w-8 h-8 rounded-lg bg-[#181818] border border-[#35221a] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-[#ffd300]" />
                </div>
                <span className="font-light">Corporate Office & Hospitality Center, Financial District, Cyberabad, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[#e3c1ad] gap-4">
          <p className="font-light">
            &copy; {currentYear} InDining & Co. All rights reserved. Where Memories Begin.
          </p>
          <div className="flex items-center space-x-6">
            <span className="hover:text-[#fcf3ed] transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-[#fcf3ed] transition-colors cursor-pointer">
              Terms of Engagement
            </span>
            <span className="hover:text-[#fcf3ed] transition-colors cursor-pointer">
              HACCP Safety Charters
            </span>
            <span className="text-[#ffd300]/90 font-feature">
              Institutional Dining Management
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
