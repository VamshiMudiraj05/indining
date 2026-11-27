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
    <footer className="bg-[#2a0d10] text-[#f6efe6] py-16 px-6 lg:px-12 border-t border-[#ffc5e6]/10 relative z-10">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#ffc5e6]/15 items-start">
          
          {/* Brand & Purpose (Col 1-5) */}
          <div className="md:col-span-5 space-y-4">
            <Logo size="md" link={false} />
            <p className="eyebrow text-[#ff99d3] text-xs font-semibold">
              Where Memories Begin.
            </p>
            <p className="font-body text-sm sm:text-base text-[#f6efe6]/80 leading-relaxed max-w-sm">
              InDining & Co. provides managed dining and cafeteria solutions for corporate offices, IT business parks, and universities across India.
            </p>
          </div>

          {/* Quick Links (Col 6-8) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="eyebrow text-[#ffc5e6] text-xs">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm font-sans font-light text-[#f6efe6]/80">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-[#ff99d3] hover:translate-x-1 transition-all inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary (Col 9-12) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="eyebrow text-[#ffc5e6] text-xs">
              Contact Details
            </h4>
            <div className="space-y-3 text-xs sm:text-sm font-sans text-[#f6efe6]/85">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#ff99d3] shrink-0" />
                <a href="mailto:vmudiraj230@gmail.com" className="hover:text-[#ff99d3] transition-colors">
                  vmudiraj230@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#ff99d3] shrink-0" />
                <a href="tel:+918247593561" className="hover:text-[#ff99d3] transition-colors">
                  +91-8247593561
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#ff99d3] shrink-0 mt-0.5" />
                <span>Financial District, Gachibowli, Hyderabad, Telangana, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs font-sans text-[#f6efe6]/60 gap-4">
          <p>
            &copy; {currentYear} InDining & Co. All rights reserved. Where Memories Begin.
          </p>

          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-2 eyebrow text-[#ffc5e6] hover:text-[#f6efe6] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
