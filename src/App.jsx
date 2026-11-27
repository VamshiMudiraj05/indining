import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeSection from './components/HomeSection';
import AboutAgendaSection from './components/AboutAgendaSection';
import VisionMissionSection from './components/VisionMissionSection';
import TeamSection from './components/TeamSection';
import ContactSection from './components/ContactSection';
import WaveDivider from './components/WaveDivider';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f6efe6] text-[#2a0d10] font-body selection:bg-[#ff99d3] selection:text-[#3d0012] relative overflow-x-hidden">
      {/* Navigation */}
      <Navbar />

      {/* Main Content: The 5 Essential Sections Styled with ui/ Aesthetic */}
      <main className="flex-grow relative z-10">
        {/* 1. Home */}
        <HomeSection />

        {/* 2. About Us / Agenda */}
        <AboutAgendaSection />

        {/* Wave Divider 1: Cream to Burgundy */}
        <WaveDivider topBg="bg-[#f6efe6]" fillColor="#63001e" />

        {/* 3. Vision & Mission */}
        <VisionMissionSection />

        {/* Wave Divider 2: Burgundy to Cream */}
        <WaveDivider topBg="bg-[#3d0012]" fillColor="#f6efe6" />

        {/* 4. Our Team */}
        <TeamSection />

        {/* Wave Divider 3: Cream to Burgundy */}
        <WaveDivider topBg="bg-[#f6efe6]" fillColor="#63001e" />

        {/* 5. Contact Us */}
        <ContactSection />
      </main>

      {/* 6. Footer */}
      <Footer />
    </div>
  );
}
