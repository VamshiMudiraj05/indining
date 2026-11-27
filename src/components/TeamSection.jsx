import React from 'react';
import { Mail, ChefHat, Users } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './SocialIcons';

export default function TeamSection() {
  const team = [
    {
      name: 'Pulaboina Vamshi',
      designation: 'Founder & Operations Lead',
      image: '/team/vamshi.jpg',
      bio: 'Leading operational strategy, institutional partnerships, and service excellence across managed corporate and campus cafeterias.',
      linkedin: 'https://www.linkedin.com/in/vamshi05/',
      github: 'https://github.com/VamshiMudiraj05',
      email: 'vmudiraj230@gmail.com',
    },
    {
      name: 'Culinary & Operations Network',
      designation: 'On-Ground Kitchen & Service Stewards',
      image: '/ui-assets/asset-024.jpg',
      bio: 'Our experienced network of executive chefs, kitchen managers, and hospitality stewards ensuring quality food delivery and strict daily sanitation.',
      isGroup: true,
    },
  ];

  return (
    <section id="team" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#181818] border-y border-[#35221A] relative">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest font-feature text-[#FFD300] font-bold">
            Leadership & People
          </span>
          <h2 className="text-3xl sm:text-5xl font-headline text-[#FCF3ED] leading-tight">
            Our Team.
          </h2>
          <p className="text-base text-[#EDD1BD]/85 font-light">
            The people behind InDining & Co., dedicated to high standards in food service and institutional hospitality.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {team.map((member, idx) => (
            <div
              key={idx}
              className="card-clean rounded-3xl p-6 sm:p-8 bg-[#231B16] border border-[#35221A] flex flex-col justify-between space-y-6"
            >
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
                {/* Photo */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-[#35221A] shrink-0 shadow-md">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Details */}
                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-headline text-[#FCF3ED]">
                    {member.name}
                  </h3>
                  <p className="text-xs uppercase tracking-wider font-feature font-bold text-[#FFD300]">
                    {member.designation}
                  </p>
                  <p className="text-xs sm:text-sm text-[#EDD1BD]/80 font-light leading-relaxed pt-2">
                    {member.bio}
                  </p>
                </div>
              </div>

              {/* Links */}
              <div className="pt-4 border-t border-[#35221A]/70 flex items-center justify-between text-xs text-[#E3C1AD]">
                {member.isGroup ? (
                  <span className="flex items-center gap-2 font-feature text-xs text-[#EDD1BD]/70">
                    <ChefHat className="w-4 h-4 text-[#FFD300]" />
                    <span>On-Site Hospitality & Kitchen Teams</span>
                  </span>
                ) : (
                  <>
                    <span className="font-feature text-[#EDD1BD]/70">Professional Profiles:</span>
                    <div className="flex items-center gap-3">
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 rounded-lg bg-[#181818] border border-[#35221A] hover:border-[#FFD300] text-[#EDD1BD] hover:text-[#FFD300] flex items-center justify-center transition-colors"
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
                          className="w-8 h-8 rounded-lg bg-[#181818] border border-[#35221A] hover:border-[#FFD300] text-[#EDD1BD] hover:text-[#FFD300] flex items-center justify-center transition-colors"
                          aria-label="GitHub profile"
                        >
                          <GithubIcon className="w-4 h-4" />
                        </a>
                      )}
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="w-8 h-8 rounded-lg bg-[#181818] border border-[#35221A] hover:border-[#FFD300] text-[#EDD1BD] hover:text-[#FFD300] flex items-center justify-center transition-colors"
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
