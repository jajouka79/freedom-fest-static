import { useEffect, useMemo, useState } from 'react';
import { ACCESS_STORAGE_KEY, AccessGate } from './components/AccessGate';
import { CoordinatesModal } from './components/CoordinatesModal';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LineupSection } from './components/LineupSection';
import { LocationSection } from './components/LocationSection';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { NewsletterSection } from './components/NewsletterSection';
import { ProfileDetailPage, getProfilePath } from './components/ProfileDetailPage';
import { PromoPage } from './components/PromoPage';
import { ProtocolModal } from './components/ProtocolModal';
import { SpeakersSection } from './components/SpeakersSection';
import { SubscribersAdminModal } from './components/SubscribersAdminModal';
import { TicketsSection } from './components/TicketsSection';
import { TopNoticeBar } from './components/TopNoticeBar';
import { ARTISTS } from './data/artists';
import { ENABLE_ACCESS_GATE, ENABLE_TOP_NOTICE_BAR } from './data/eventContent';
import { ProtocolDocument } from './data/protocols';
import { SPEAKERS } from './data/speakers';
import { ArtistDetailProfile } from './data/types';
import { FlyerStudio } from './flyer/FlyerStudio';

type AppRoute =
  | { view: 'flyer' }
  | { view: 'promo' }
  | { view: 'site' }
  | { view: 'profile'; kind: 'Artist' | 'Speaker'; id: string };

const PUBLISHED_ARTISTS: ArtistDetailProfile[] = ARTISTS.filter((a) => a.publish);
const PUBLISHED_SPEAKERS: ArtistDetailProfile[] = SPEAKERS.filter((s) => s.publish);

function resolveRouteFromLocation(): AppRoute {
  try {
    const params = new URLSearchParams(window.location.search);
    const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';

    if (params.get('view') === 'flyer' || cleanPath === '/flyer') {
      return { view: 'flyer' };
    }

    if (params.get('view') === 'promo' || cleanPath === '/promo') {
      return { view: 'promo' };
    }

    const artistMatch = cleanPath.match(/^\/artists\/([^/]+)$/);
    if (artistMatch) {
      return { view: 'profile', kind: 'Artist', id: decodeURIComponent(artistMatch[1]) };
    }

    const speakerMatch = cleanPath.match(/^\/speakers\/([^/]+)$/);
    if (speakerMatch) {
      return { view: 'profile', kind: 'Speaker', id: decodeURIComponent(speakerMatch[1]) };
    }

    const artistParam = params.get('artist');
    if (artistParam) {
      return { view: 'profile', kind: 'Artist', id: artistParam };
    }

    const speakerParam = params.get('speaker');
    if (speakerParam) {
      return { view: 'profile', kind: 'Speaker', id: speakerParam };
    }

    return { view: 'site' };
  } catch {
    return { view: 'site' };
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => resolveRouteFromLocation());
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    if (!ENABLE_ACCESS_GATE) return true;
    try {
      return window.sessionStorage.getItem(ACCESS_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [coordsOpen, setCoordsOpen] = useState(false);
  const [subscribersAdminOpen, setSubscribersAdminOpen] = useState(false);
  const [protocolDocId, setProtocolDocId] = useState<ProtocolDocument['id'] | null>(null);

  const anyModalOpen =
    unlocked && (coordsOpen || subscribersAdminOpen || protocolDocId !== null);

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

  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolveRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const pushPath = (pathname: string, hash = '') => {
    try {
      window.history.pushState(null, '', `${pathname}${hash}`);
    } catch {
      // Ignore history API errors
    }
  };

  const navigateHome = (sectionId?: string) => {
    pushPath('/');
    setRoute({ view: 'site' });

    window.setTimeout(() => {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 30);
  };

  const navigateToPromo = () => {
    pushPath('/promo');
    setRoute({ view: 'promo' });
  };

  const navigateToProfile = (profile: ArtistDetailProfile) => {
    pushPath(getProfilePath(profile));
    setRoute({ view: 'profile', kind: profile.kind, id: profile.id });
  };

  const handleTicketsClick = () => {
    if (route.view !== 'site') {
      navigateHome('tickets');
      return;
    }
    const el = document.getElementById('tickets');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeProfileContext = useMemo(() => {
    if (route.view !== 'profile') return null;
    const pool = route.kind === 'Artist' ? PUBLISHED_ARTISTS : PUBLISHED_SPEAKERS;
    const idx = pool.findIndex((item) => item.id === route.id);
    if (idx < 0) return null;
    const profile = pool[idx];
    const prevProfile = pool.length > 1 ? pool[(idx - 1 + pool.length) % pool.length] : null;
    const nextProfile = pool.length > 1 ? pool[(idx + 1) % pool.length] : null;
    return { profile, prevProfile, nextProfile };
  }, [route]);

  if (route.view === 'flyer') {
    return <FlyerStudio onOpenFestivalSite={() => navigateHome()} />;
  }

  if (ENABLE_ACCESS_GATE && !unlocked) {
    return <AccessGate onUnlock={() => setUnlocked(true)} />;
  }

  return (
    <div className="min-h-screen bg-brand-royalBright text-white font-body antialiased selection:bg-brand-red selection:text-white flex flex-col">
      {ENABLE_TOP_NOTICE_BAR && <TopNoticeBar />}
      <Header
        onNavigateHome={navigateHome}
        onNavigatePromo={navigateToPromo}
        isPromoActive={route.view === 'promo'}
      />

      <main className="flex-1">
        {route.view === 'promo' ? (
          <PromoPage
            artists={PUBLISHED_ARTISTS}
            speakers={PUBLISHED_SPEAKERS}
            onBackHome={() => navigateHome()}
            onNavigateProfile={navigateToProfile}
          />
        ) : activeProfileContext ? (
          <ProfileDetailPage
            profile={activeProfileContext.profile}
            links={activeProfileContext.profile.links ?? []}
            prevProfile={activeProfileContext.prevProfile}
            nextProfile={activeProfileContext.nextProfile}
            onNavigateProfile={navigateToProfile}
            onBackToSection={(sectionId) => navigateHome(sectionId)}
            onBookPass={handleTicketsClick}
          />
        ) : (
          <>
            <HeroSection onTicketsClick={handleTicketsClick} />
            <MarqueeRibbon />
            <FeaturesSection />
            <LineupSection onSelectArtist={navigateToProfile} />
            <SpeakersSection onSelectSpeaker={navigateToProfile} />
            <LocationSection onRegisterCoordinates={() => setCoordsOpen(true)} />
            <TicketsSection />
            <NewsletterSection />
          </>
        )}
      </main>

      <Footer
        onOpenProtocol={(docId) => setProtocolDocId(docId)}
        onOpenOrganiserList={() => setSubscribersAdminOpen(true)}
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
