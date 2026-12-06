import { useState } from 'react';
import { CoordinatesModal } from './components/CoordinatesModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LineupSection } from './components/LineupSection';
import { LocationSection } from './components/LocationSection';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { NewsletterSection } from './components/NewsletterSection';
import { PillarsSection } from './components/PillarsSection';
import { ProtocolModal } from './components/ProtocolModal';
import { RosterDossierModal } from './components/RosterDossierModal';
import { TicketEnlistmentModal } from './components/TicketEnlistmentModal';
import { TicketsSection } from './components/TicketsSection';
import { TopNoticeBar } from './components/TopNoticeBar';
import { ProtocolDocument, TICKET_TIERS, TicketTier } from './data/festivalData';

export default function App() {
  const [allocationPct, setAllocationPct] = useState(84);
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<TicketTier>(TICKET_TIERS[1]);
  const [rosterOpen, setRosterOpen] = useState(false);
  const [rosterInitialStage, setRosterInitialStage] = useState('ALL');
  const [coordsOpen, setCoordsOpen] = useState(false);
  const [protocolDocId, setProtocolDocId] = useState<ProtocolDocument['id'] | null>(null);

  const openTicketModal = (tier: TicketTier = TICKET_TIERS[1]) => {
    setSelectedTier(tier);
    setTicketModalOpen(true);
  };

  const openRosterDossier = (stage = 'ALL') => {
    setRosterInitialStage(stage);
    setRosterOpen(true);
  };

  return (
    <div className="min-h-screen bg-brand-royalBright text-white font-body antialiased selection:bg-brand-red selection:text-white">
      <TopNoticeBar allocationPct={allocationPct} />
      <Header onEnlistClick={() => openTicketModal(TICKET_TIERS[1])} />

      <main>
        <HeroSection onEnlistClick={() => openTicketModal(TICKET_TIERS[1])} />
        <MarqueeRibbon />
        <PillarsSection />
        <LineupSection onOpenRosterDossier={openRosterDossier} />
        <LocationSection onRegisterCoordinates={() => setCoordsOpen(true)} />
        <TicketsSection onSelectTier={openTicketModal} />
        <NewsletterSection />
      </main>

      <Footer onOpenProtocol={(docId) => setProtocolDocId(docId)} />

      <TicketEnlistmentModal
        isOpen={ticketModalOpen}
        initialTier={selectedTier}
        onClose={() => setTicketModalOpen(false)}
        onPassIssued={() => setAllocationPct((prev) => Math.min(99, prev + 1))}
      />

      <RosterDossierModal
        isOpen={rosterOpen}
        initialStage={rosterInitialStage}
        onClose={() => setRosterOpen(false)}
      />

      <CoordinatesModal isOpen={coordsOpen} onClose={() => setCoordsOpen(false)} />

      <ProtocolModal docId={protocolDocId} onClose={() => setProtocolDocId(null)} />
    </div>
  );
}
