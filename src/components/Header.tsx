import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FestivalLogo } from './BritishFlags';

interface HeaderProps {
  onEnlistClick: () => void;
}

export function Header({ onEnlistClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className="md:sticky top-0 z-40 backdrop-blur-md border-b-4 border-brand-red bg-brand-deepBlue/85"
      data-purpose="main-navigation"
    >
      <div className="container mx-auto px-6 py-3 flex items-center justify-between gap-4">
        <nav className="hidden lg:flex items-center space-x-8 font-headline font-black text-sm tracking-widest">
          <a
            className="text-white hover:text-brand-crimsonBright transition-colors duration-150 uppercase py-1 border-b-2 border-transparent hover:border-brand-crimsonBright whitespace-nowrap"
            href="#lineup"
          >
            LINEUP
          </a>
          <a
            className="text-white hover:text-brand-crimsonBright transition-colors duration-150 uppercase py-1 border-b-2 border-transparent hover:border-brand-crimsonBright whitespace-nowrap"
            href="#speakers"
          >
            SPEAKERS
          </a>
          <a
            className="text-white hover:text-brand-crimsonBright transition-colors duration-150 uppercase py-1 border-b-2 border-transparent hover:border-brand-crimsonBright whitespace-nowrap"
            href="#pillars"
          >
            MANIFESTO
          </a>
        </nav>

        <div className="flex justify-center items-center py-0.5">
          <a className="inline-flex items-center gap-4 group cursor-pointer py-0.5" href="#top">
            <FestivalLogo className="w-auto object-contain h-20 sm:h-28 lg:h-36" />
          </a>
        </div>

        <div className="flex items-center space-x-4 sm:space-x-6">
          <nav className="hidden lg:flex items-center space-x-8 font-headline font-black text-sm tracking-widest">
            <a
              className="text-white hover:text-brand-crimsonBright transition-colors duration-150 uppercase py-1 border-b-2 border-transparent hover:border-brand-crimsonBright whitespace-nowrap"
              href="#location"
            >
              LOCATION
            </a>
          </nav>

          <button
            type="button"
            onClick={onEnlistClick}
            className="bg-brand-red hover:bg-brand-crimsonBright text-white font-headline text-xs sm:text-sm font-black tracking-widest px-4 sm:px-6 py-2.5 uppercase border-2 border-white shadow-[4px_4px_0px_#000B26] transition-all transform hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
          >
            ENLIST TICKETS
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 border-2 border-brand-borderMuted bg-brand-navy text-white hover:border-white transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t-2 border-brand-borderMuted bg-brand-deepBlue px-6 py-4">
          <nav className="flex flex-col space-y-3 font-headline font-black text-sm tracking-widest uppercase">
            <a
              href="#lineup"
              onClick={() => setMobileMenuOpen(false)}
              className="text-white hover:text-brand-crimsonBright py-2 border-b border-brand-borderMuted/60"
            >
              LINEUP
            </a>
            <a
              href="#speakers"
              onClick={() => setMobileMenuOpen(false)}
              className="text-white hover:text-brand-crimsonBright py-2 border-b border-brand-borderMuted/60"
            >
              SPEAKERS
            </a>
            <a
              href="#pillars"
              onClick={() => setMobileMenuOpen(false)}
              className="text-white hover:text-brand-crimsonBright py-2 border-b border-brand-borderMuted/60"
            >
              MANIFESTO
            </a>
            <a
              href="#location"
              onClick={() => setMobileMenuOpen(false)}
              className="text-white hover:text-brand-crimsonBright py-2"
            >
              LOCATION
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
