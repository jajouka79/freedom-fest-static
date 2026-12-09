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
import { TicketsSection } from './components/TicketsSection';
import { TopNoticeBar } from './components/TopNoticeBar';
import { APP_CONFIG } from './config';
import { ArtistDetailProfile } from './data/types';
import { ProtocolDocument } from './data/protocols';
import { FlyerStudio } from './flyer/FlyerStudio';

export default function App() {
  const [activeView, setActiveView] = useState<'flyer' | 'site'>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('view') === 'flyer' || window.location.pathname === '/flyer') {
        return 'flyer';
      }
      return 'site';
    } catch {
      return 'site';
    }
  });
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(ACCESS_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [rosterOpen, setRosterOpen] = useState(false);
  const [selectedArtist, setSelectedArtist] = useState<ArtistDetailProfile | null>(null);
  const [coordsOpen, setCoordsOpen] = useState(false);
  const [subscribersAdminOpen, setSubscribersAdminOpen] = useState(false);
  const [protocolDocId, setProtocolDocId] = useState<ProtocolDocument['id'] | null>(null);

  const anyModalOpen =
    unlocked &&
    (rosterOpen ||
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

  if (activeView === 'flyer') {
    return <FlyerStudio onOpenFestivalSite={() => setActiveView('site')} />;
  }

  if (!unlocked) {
    return (
      <AccessGate
        onUnlock={() => setUnlocked(true)}
        onOpenFlyerStudio={() => setActiveView('flyer')}
      />
    );
  }

  const handleTicketsClick = () => {
    const el = document.getElementById('tickets');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-brand-royalBright text-white font-body antialiased selection:bg-brand-red selection:text-white">
      <TopNoticeBar />
      <Header />

      <main>
        <HeroSection onTicketsClick={handleTicketsClick} />
        <MarqueeRibbon />
        <PillarsSection />
        <LineupSection
          onSelectArtist={(artist) => {
            if (APP_CONFIG.artist_popup) setSelectedArtist(artist);
          }}
        />
        <SpeakersSection
          onSelectSpeaker={(speaker) => {
            if (APP_CONFIG.speaker_popup) setSelectedArtist(speaker);
          }}
        />
        <LocationSection onRegisterCoordinates={() => setCoordsOpen(true)} />
        <TicketsSection />
        <NewsletterSection />
      </main>

      <Footer
        onOpenProtocol={(docId) => setProtocolDocId(docId)}
        onOpenOrganiserList={() => setSubscribersAdminOpen(true)}
      />

      <div className="no-print fixed bottom-4 right-4 z-40">
        <button
          type="button"
          onClick={() => setActiveView('flyer')}
          className="bg-brand-red hover:bg-brand-crimsonBright text-white font-headline font-black text-xs uppercase tracking-wider px-4 py-2.5 border-2 border-white shadow-[4px_4px_0px_#000B26] cursor-pointer"
        >
          A5 Flyer Studio
        </button>
      </div>

      <RosterDossierModal
        isOpen={rosterOpen}
        initialFilter="ALL"
        onClose={() => setRosterOpen(false)}
      />

      {(APP_CONFIG.artist_popup || APP_CONFIG.speaker_popup) && (
        <ArtistDetailModal
          profile={selectedArtist}
          onSelectProfile={setSelectedArtist}
          onClose={() => setSelectedArtist(null)}
          onBookPass={handleTicketsClick}
        />
      )}

      <CoordinatesModal isOpen={coordsOpen} onClose={() => setCoordsOpen(false)} />

      <ProtocolModal docId={protocolDocId} onClose={() => setProtocolDocId(null)} />

      <SubscribersAdminModal
        isOpen={subscribersAdminOpen}
        onClose={() => setSubscribersAdminOpen(false)}
      />
    </div>
  );
}
