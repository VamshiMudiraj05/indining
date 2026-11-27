import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeSection from './components/HomeSection';
import AboutAgendaSection from './components/AboutAgendaSection';
import VisionMissionSection from './components/VisionMissionSection';
import TeamSection from './components/TeamSection';
import ContactSection from './components/ContactSection';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-[#231B16] text-[#F8EAE0] font-body selection:bg-[#FFD300] selection:text-[#120A06] relative">
      {/* Subtle paper texture background */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.035] bg-paper-texture z-0" />

      {/* Navigation */}
      <Navbar />

      {/* Main Content: The 5 Essential Sections */}
      <main className="flex-grow relative z-10">
        {/* 1. Home */}
        <HomeSection />

        {/* 2. About Us / Agenda */}
        <AboutAgendaSection />

        {/* 3. Vision & Mission */}
        <VisionMissionSection />

        {/* 4. Our Team */}
        <TeamSection />

        {/* 5. Contact Us */}
        <ContactSection />
      </main>

      {/* 6. Footer */}
      <Footer />
    </div>
  );
}
