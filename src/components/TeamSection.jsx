import React from 'react';
import { Mail, ChefHat } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './SocialIcons';

export default function TeamSection() {
  const team = [
    {
      name: 'Pulaboina Vamshi',
      designation: 'Founder & Operations Lead',
      image: '/team/vamshi.jpg',
      bio: 'Leading operational strategy, institutional partnerships, and food-service execution across managed corporate and campus cafeterias.',
      linkedin: 'https://www.linkedin.com/in/vamshi05/',
      github: 'https://github.com/VamshiMudiraj05',
      email: 'vmudiraj230@gmail.com',
    },
    {
      name: 'Culinary & Service Network',
      designation: 'On-Ground Kitchen & Service Stewards',
      image: '/ui-assets/asset-024.jpg',
      bio: 'Our experienced network of executive chefs, kitchen managers, and hospitality stewards ensuring quality food preparation and strict daily hygiene.',
      isGroup: true,
    },
  ];

  return (
    <section id="team" className="relative bg-[#f6efe6] text-[#2a0d10] py-24 lg:py-32 overflow-hidden">
      {/* Paper texture overlay from ui/assets */}
      <div className="grain pointer-events-none opacity-20" />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="eyebrow text-[#63001e]/80 eyebrow-dash inline-flex items-center justify-center">
            Leadership & People
          </span>
          <h2 className="font-display text-[#63001e] text-stroke uppercase tracking-normal leading-[1.1] text-4xl sm:text-5xl lg:text-6xl">
            Our Team <strong className="display-fill">In Action.</strong>
          </h2>
          <p className="font-body text-[#2a0d10]/80 text-base sm:text-lg">
            The people behind InDining & Co., dedicated to high standards in food service and institutional hospitality.
          </p>
        </div>

        {/* Team Grid in Madie card style */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {team.map((member, idx) => (
            <div
              key={idx}
              className="group relative bg-white/90 rounded-[28px] p-7 sm:p-9 border border-[#63001e]/12 card-lift flex flex-col justify-between space-y-6 shadow-[0_12px_36px_rgba(99,0,30,0.06)]"
            >
              {/* Napkin background accent */}
              <div className="napkin absolute bottom-4 right-4 w-28 h-28 rounded-2xl bg-[#ecdfd0]/30 -z-0 pointer-events-none" />

              <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
                {/* Photo with frame */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-[#63001e]/20 shrink-0 shadow-md">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Info */}
                <div className="space-y-1.5">
                  <h3 className="font-display text-[#63001e] uppercase tracking-wider text-xl sm:text-2xl">
                    {member.name}
                  </h3>
                  <p className="mono text-xs font-semibold uppercase tracking-wider text-[#8b1c3c]">
                    {member.designation}
                  </p>
                  <p className="font-body text-[#2a0d10]/75 text-sm sm:text-base leading-relaxed pt-2">
                    {member.bio}
                  </p>
                </div>
              </div>

              {/* Action Links */}
              <div className="relative z-10 pt-5 border-t border-[#63001e]/10 flex items-center justify-between text-xs text-[#2a0d10]/70">
                {member.isGroup ? (
                  <span className="flex items-center gap-2 font-sans font-medium text-xs text-[#63001e]">
                    <ChefHat className="w-4 h-4 text-[#8b1c3c]" />
                    <span>On-Site Hospitality & Kitchen Teams</span>
                  </span>
                ) : (
                  <>
                    <span className="eyebrow text-[#63001e]/70 text-[10px]">Professional Profiles:</span>
                    <div className="flex items-center gap-3">
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-9 h-9 rounded-xl bg-[#f6efe6] border border-[#63001e]/20 hover:border-[#63001e] text-[#63001e] hover:bg-[#63001e] hover:text-[#f6efe6] flex items-center justify-center transition-all shadow-sm"
                          aria-label="LinkedIn profile"
                        >
                          <LinkedinIcon className="w-4 h-4" />
                        </a>
                      )}
                      {member.github && (
                        <a
                          href={member.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-9 h-9 rounded-xl bg-[#f6efe6] border border-[#63001e]/20 hover:border-[#63001e] text-[#63001e] hover:bg-[#63001e] hover:text-[#f6efe6] flex items-center justify-center transition-all shadow-sm"
                          aria-label="GitHub profile"
                        >
                          <GithubIcon className="w-4 h-4" />
                        </a>
                      )}
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="w-9 h-9 rounded-xl bg-[#f6efe6] border border-[#63001e]/20 hover:border-[#63001e] text-[#63001e] hover:bg-[#63001e] hover:text-[#f6efe6] flex items-center justify-center transition-all shadow-sm"
                          aria-label="Send email"
                        >
                          <Mail className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
