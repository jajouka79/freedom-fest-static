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
      className="lg:sticky top-0 z-40 backdrop-blur-md border-b-4 border-brand-red bg-brand-deepBlue/85"
      data-purpose="main-navigation"
    >
      <div className="container mx-auto px-8 sm:px-12 lg:px-16 py-3 flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 lg:gap-6">
        <nav className="hidden lg:flex items-center justify-start space-x-6 xl:space-x-8 font-headline font-black text-sm tracking-widest lg:order-1">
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
            VALUES
          </a>
        </nav>

        <div className="w-full lg:w-auto flex justify-center items-center py-0.5 order-1 lg:order-2">
          <a className="w-full lg:w-auto flex justify-center items-center py-0.5" href="#top">
            <FestivalLogo className="w-full h-auto max-h-44 sm:max-h-52 lg:w-auto lg:h-36 object-contain mx-auto" />
          </a>
        </div>

        <div className="w-full lg:w-auto flex items-center justify-between lg:justify-end gap-4 sm:gap-6 order-2 lg:order-3">
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8 font-headline font-black text-sm tracking-widest">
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
            className="flex-1 lg:flex-none bg-brand-red hover:bg-brand-crimsonBright text-white font-headline text-xs sm:text-sm font-black tracking-widest px-4 sm:px-6 xl:px-8 py-2.5 uppercase border-2 border-white shadow-[4px_4px_0px_#000B26] transition-all transform hover:-translate-y-0.5 whitespace-nowrap cursor-pointer text-center"
          >
            GET TICKETS
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 border-2 border-brand-borderMuted bg-brand-navy text-white hover:border-white transition-colors cursor-pointer shrink-0"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t-2 border-brand-borderMuted bg-brand-deepBlue px-8 sm:px-12 lg:px-16 py-4">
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
              VALUES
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
