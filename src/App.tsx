import { useEffect, useState } from 'react';
import { ACCESS_STORAGE_KEY, AccessGate } from './components/AccessGate';
import { ArtistDetailModal } from './components/ArtistDetailModal';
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
import { SpeakersSection } from './components/SpeakersSection';
import { SubscribersAdminModal } from './components/SubscribersAdminModal';
import { TicketEnlistmentModal } from './components/TicketEnlistmentModal';
import { TicketsSection } from './components/TicketsSection';
import { TopNoticeBar } from './components/TopNoticeBar';
import {
  ArtistDetailProfile,
  ProtocolDocument,
  TICKET_TIERS,
  TicketTier,
} from './data/festivalData';

export default function App() {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(ACCESS_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<TicketTier>(TICKET_TIERS[1]);
  const [rosterOpen, setRosterOpen] = useState(false);
  const [selectedArtist, setSelectedArtist] = useState<ArtistDetailProfile | null>(null);
  const [coordsOpen, setCoordsOpen] = useState(false);
  const [subscribersAdminOpen, setSubscribersAdminOpen] = useState(false);
  const [protocolDocId, setProtocolDocId] = useState<ProtocolDocument['id'] | null>(null);

  const anyModalOpen =
    unlocked &&
    (ticketModalOpen ||
      rosterOpen ||
      selectedArtist !== null ||
      coordsOpen ||
      subscribersAdminOpen ||
      protocolDocId !== null);

  useEffect(() => {
    if (!anyModalOpen) return;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.paddingRight = prevBodyPaddingRight;
    };
  }, [anyModalOpen]);

  if (!unlocked) {
    return <AccessGate onUnlock={() => setUnlocked(true)} />;
  }

  const handleTicketsClick = () => {
    const el = document.getElementById('tickets');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.open('https://billetto.co.uk/e/freedom-fest-tickets-2101567/select', '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="min-h-screen bg-brand-royalBright text-white font-body antialiased selection:bg-brand-red selection:text-white">
      <TopNoticeBar />
      <Header onEnlistClick={handleTicketsClick} />

      <main>
        <HeroSection onEnlistClick={handleTicketsClick} />
        <MarqueeRibbon />
        <PillarsSection />
        <LineupSection onSelectArtist={setSelectedArtist} />
        <SpeakersSection onSelectSpeaker={setSelectedArtist} />
        <LocationSection onRegisterCoordinates={() => setCoordsOpen(true)} />
        <TicketsSection onSelectTier={handleTicketsClick} />
        <NewsletterSection />
      </main>

      <Footer
        onOpenProtocol={(docId) => setProtocolDocId(docId)}
        onOpenOrganiserList={() => setSubscribersAdminOpen(true)}
      />

      <TicketEnlistmentModal
        isOpen={ticketModalOpen}
        initialTier={selectedTier}
        onClose={() => setTicketModalOpen(false)}
        onPassIssued={() => {}}
      />

      <RosterDossierModal
        isOpen={rosterOpen}
        initialFilter="ALL"
        onClose={() => setRosterOpen(false)}
      />

      <ArtistDetailModal
        profile={selectedArtist}
        onSelectProfile={setSelectedArtist}
        onClose={() => setSelectedArtist(null)}
        onBookPass={handleTicketsClick}
      />

      <CoordinatesModal isOpen={coordsOpen} onClose={() => setCoordsOpen(false)} />

      <ProtocolModal docId={protocolDocId} onClose={() => setProtocolDocId(null)} />

      <SubscribersAdminModal
        isOpen={subscribersAdminOpen}
        onClose={() => setSubscribersAdminOpen(false)}
      />
    </div>
  );
}
