import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import AetherFlowHero from './components/ui/aether-flow-hero';
import { TechLogosBar } from './components/TechLogosBar';
import { PromiseSection } from './components/PromiseSection';
import { ProcessJourneySection } from './components/ProcessJourneySection';
import { MissionsSection } from './components/MissionsSection';
import { SecurityTrustSection } from './components/SecurityTrustSection';
import { TalentPoolSection } from './components/TalentPoolSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { JoinModal } from './components/JoinModal';
import { DiscoverModal } from './components/DiscoverModal';
import { LoginPage } from './components/LoginPage';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'login'>('home');
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [discoverModalOpen, setDiscoverModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F8FAFC] font-sans antialiased selection:bg-white selection:text-[#101214]">
      {/* Sticky Navbar */}
      <Navbar
        onOpenJoin={() => setJoinModalOpen(true)}
        onOpenDiscover={() => setDiscoverModalOpen(true)}
        onOpenLogin={() => setCurrentView('login')}
      />

      {currentView === 'login' ? (
        <LoginPage onBack={() => setCurrentView('home')} />
      ) : (
        <>
          {/* Main Sections Hierarchy */}
          <main>
            {/* Aether Flow Interactive Dynamic Canvas Hero Section */}
            <AetherFlowHero />

            {/* Tech Logos Loop Bar */}
            <TechLogosBar />

            {/* 04: Promesse Unitgrowth */}
            <PromiseSection />

            {/* Parcours transparent de bout en bout */}
            <ProcessJourneySection />

            {/* Offres du moment / Missions réelles */}
            <MissionsSection onOpenJoin={() => setJoinModalOpen(true)} />

            {/* Environnement de confiance / Sécurité */}
            <SecurityTrustSection />

            {/* Ils font partie du vivier / Freelances */}
            <TalentPoolSection />

            {/* Questions fréquentes / FAQ */}
            <FaqSection />
          </main>

          {/* Footer */}
          <Footer />
        </>
      )}

      {/* Modals */}
      <JoinModal
        isOpen={joinModalOpen}
        onClose={() => setJoinModalOpen(false)}
      />

      <DiscoverModal
        isOpen={discoverModalOpen}
        onClose={() => setDiscoverModalOpen(false)}
        onOpenJoin={() => setJoinModalOpen(true)}
      />
    </div>
  );
}
