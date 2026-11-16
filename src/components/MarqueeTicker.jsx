import React from 'react';

export default function MarqueeTicker({
  items = [
    'Where Memories Begin',
    'Corporate Dining',
    'University Campuses',
    'HACCP Safety Standard',
    'IT Business Parks',
    'Bespoke Culinary Curation',
    'Zero-Queue Digital Stack',
    'Nutritional Excellence',
    'Hospitality Management',
  ],
}) {
  return (
    <div className="w-full overflow-hidden py-4 border-y border-[#35221a] bg-[#120a06] relative select-none">
      <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-[#120a06] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-[#120a06] to-transparent z-10 pointer-events-none" />
      
      <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
        {[...items, ...items].map((text, idx) => (
          <div key={idx} className="flex items-center gap-8">
            <span className="text-sm sm:text-base font-feature uppercase tracking-[0.16em] text-[#edd1bd]/85 font-medium">
              {text}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#ffd300] inline-block shadow-[0_0_10px_#ffd300]" />
          </div>
        ))}
      </div>
    </div>
  );
}
