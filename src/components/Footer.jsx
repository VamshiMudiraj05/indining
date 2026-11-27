import React from 'react';
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Vision & Mission', href: '#vision-mission' },
    { name: 'Our Team', href: '#team' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#120A06] border-t border-[#35221A] text-[#EDD1BD] py-14 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-[#35221A]/70 items-start">
          
          {/* Brand & Purpose (Col 1-5) */}
          <div className="md:col-span-5 space-y-4">
            <Logo size="md" link={false} />
            <p className="text-xs uppercase tracking-widest text-[#FFD300] font-feature font-bold">
              Where Memories Begin.
            </p>
            <p className="text-sm text-[#EDD1BD]/80 leading-relaxed max-w-sm font-light">
              InDining & Co. provides managed dining and cafeteria solutions for corporate offices, IT business parks, and universities across India.
            </p>
          </div>

          {/* Quick Links (Col 6-8) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-bold text-[#FFD300] font-feature">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm font-light">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-[#FCF3ED] hover:translate-x-1 transition-all inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary (Col 9-12) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-bold text-[#FFD300] font-feature">
              Contact Details
            </h4>
            <div className="space-y-2.5 text-xs text-[#EDD1BD]/85">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FFD300] shrink-0" />
                <a href="mailto:vmudiraj230@gmail.com" className="hover:text-[#FFD300] transition-colors">
                  vmudiraj230@gmail.com / partnerships@indining.co
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FFD300] shrink-0" />
                <a href="tel:+918247593561" className="hover:text-[#FFD300] transition-colors">
                  +91-8247593561
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FFD300] shrink-0 mt-0.5" />
                <span>Financial District, Gachibowli, Hyderabad, Telangana, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#E3C1AD]/70 gap-3">
          <p>
            &copy; {currentYear} InDining & Co. All rights reserved. Where Memories Begin.
          </p>

          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-1.5 hover:text-[#FFD300] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
