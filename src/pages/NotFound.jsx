import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import Logo from '../components/Logo';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-24 bg-[#2B1B14]">
      <div className="max-w-md w-full text-center space-y-6">
        <Logo size="lg" link={false} className="justify-center" />
        
        <span className="text-6xl font-headline text-[#F5A800] block font-light">
          404
        </span>

        <h1 className="text-2xl sm:text-3xl font-headline text-[#FCF3ED]">
          Page Not Found
        </h1>

        <p className="text-sm text-[#EDD1BD]/80 leading-relaxed">
          The requested institutional page does not exist or has been relocated within our directory.
        </p>

        <div className="pt-4 flex justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#F5A800] hover:bg-[#ffb414] text-[#141414] px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider font-feature transition-all shadow-md"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 border border-[#35221A] text-[#EDD1BD] hover:border-[#F5A800] px-6 py-3 rounded-full text-xs font-medium uppercase tracking-wider font-feature transition-all"
          >
            <span>Explore Services</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

