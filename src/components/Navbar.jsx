import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, PhoneCall } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Solutions', path: '/solutions' },
    { name: 'Partnerships', path: '/partnerships' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#181818]/95 backdrop-blur-md border-b border-[#35221a] py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
          : 'bg-[#231b16]/85 backdrop-blur-sm border-b border-[#35221a]/60 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Logo size="md" />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 text-xs font-bold tracking-widest uppercase font-feature transition-all duration-200 relative group ${
                    isActive
                      ? 'text-[#ffd300]'
                      : 'text-[#edd1bd] hover:text-[#fcf3ed]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>
                    <span
                      className={`absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#ffd300] transition-all duration-300 rounded-full ${
                        isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Highlighted Delta Yellow CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link
              to="/contact?type=partner"
              className="btn-delta-yellow inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs"
            >
              <span>Let's Partner</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#edd1bd] hover:text-[#fcf3ed] hover:bg-[#35221a]/60 transition-colors focus:outline-none focus:ring-2 focus:ring-[#ffd300]"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#ffd300]" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-full bg-[#181818]/98 backdrop-blur-xl border-b border-[#35221a] px-5 pt-4 pb-8 shadow-2xl transition-all duration-300 animate-in fade-in slide-in-from-top-4">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider font-feature transition-all ${
                    isActive
                      ? 'bg-[#231b16] text-[#ffd300] border-l-4 border-[#ffd300]'
                      : 'text-[#edd1bd] hover:bg-[#35221a]/50 hover:text-[#fcf3ed]'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <div className="pt-4 border-t border-[#35221a] mt-2 flex flex-col gap-3">
              <Link
                to="/contact?type=partner"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full btn-delta-yellow flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-xs"
              >
                <span>Let's Partner</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              
              <a
                href="tel:+918000463464"
                className="w-full flex items-center justify-center gap-2 bg-[#231b16] text-[#edd1bd] border border-[#35221a] py-3 px-4 rounded-xl text-xs font-feature font-medium hover:border-[#ffd300]/50"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#ffd300]" />
                <span>Call Institutional Desk</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
