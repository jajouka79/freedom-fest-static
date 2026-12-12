import { EVENT_CONTENT } from '../data/eventContent';
import { FestivalLogo } from './BritishFlags';

interface HeaderProps {
  onNavigateHome?: (sectionId?: string) => void;
  onNavigatePromo?: () => void;
  isPromoActive?: boolean;
}

export function Header({
  onNavigateHome,
  onNavigatePromo,
  isPromoActive = false,
}: HeaderProps) {
  const handleHomeLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId?: string
  ) => {
    if (!onNavigateHome) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigateHome(sectionId);
  };

  const handlePromoLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigatePromo) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigatePromo();
  };

  return (
    <header
      className="relative lg:sticky top-0 z-40 backdrop-blur-md border-b-4 border-brand-red bg-brand-deepBlue/85 overflow-visible"
      data-purpose="main-navigation"
    >
      <div className="container mx-auto px-8 sm:px-12 lg:px-16 xl:px-32 py-3 flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 lg:gap-6 overflow-visible">
        <div className="hidden lg:flex items-center justify-start gap-8 lg:order-1">
          <a
            className={`transition-colors duration-150 font-headline font-black text-sm tracking-widest uppercase py-1 border-b-2 whitespace-nowrap shrink-0 ${
              !isPromoActive
                ? 'text-brand-crimsonBright border-brand-crimsonBright'
                : 'text-white hover:text-brand-crimsonBright border-transparent hover:border-brand-crimsonBright'
            }`}
            href="/"
            onClick={(e) => handleHomeLinkClick(e)}
          >
            HOME
          </a>
          <a
            className={`transition-colors duration-150 font-headline font-black text-sm tracking-widest uppercase py-1 border-b-2 whitespace-nowrap shrink-0 ${
              isPromoActive
                ? 'text-brand-crimsonBright border-brand-crimsonBright'
                : 'text-white hover:text-brand-crimsonBright border-transparent hover:border-brand-crimsonBright'
            }`}
            href="/promo"
            onClick={handlePromoLinkClick}
          >
            PROMO
          </a>
        </div>

        <div className="w-full lg:w-auto flex justify-center items-center lg:items-start py-0.5 order-1 lg:order-2 lg:relative lg:z-50 lg:shrink-0 overflow-visible">
          <a
            className="w-full lg:w-auto flex justify-center items-center py-0.5 lg:-mb-[72px] relative z-50"
            href="/"
            onClick={(e) => handleHomeLinkClick(e)}
          >
            <FestivalLogo className="w-full h-auto max-h-[264px] sm:max-h-[312px] lg:w-auto lg:h-[216px] lg:max-h-none lg:max-w-none object-contain mx-auto lg:drop-shadow-[0_6px_14px_rgba(0,11,38,0.65)]" />
          </a>
        </div>

        <div className="hidden lg:flex items-center justify-end gap-8 lg:order-3">
          <a
            className="text-white hover:text-brand-crimsonBright transition-colors duration-150 font-headline font-black text-sm tracking-widest uppercase py-1 border-b-2 border-transparent hover:border-brand-crimsonBright whitespace-nowrap shrink-0"
            href="/"
            onClick={(e) => handleHomeLinkClick(e, 'updates')}
          >
            SIGN UP
          </a>
          <a
            className="text-white hover:text-brand-crimsonBright transition-colors duration-150 font-headline font-black text-sm tracking-widest uppercase py-1 border-b-2 border-transparent hover:border-brand-crimsonBright whitespace-nowrap shrink-0"
            href={`mailto:${EVENT_CONTENT.brand.contactEmail}`}
          >
            CONTACT
          </a>
        </div>

        <div className="flex flex-wrap lg:hidden items-center justify-center gap-x-4 sm:gap-x-6 gap-y-2 pt-1 order-2 font-headline font-black text-sm tracking-widest uppercase">
          <a
            className={`transition-colors duration-150 py-1 border-b-2 whitespace-nowrap shrink-0 ${
              !isPromoActive
                ? 'text-brand-crimsonBright border-brand-crimsonBright'
                : 'text-white hover:text-brand-crimsonBright border-transparent hover:border-brand-crimsonBright'
            }`}
            href="/"
            onClick={(e) => handleHomeLinkClick(e)}
          >
            HOME
          </a>
          <span className="text-brand-borderMuted" aria-hidden="true">
            ·
          </span>
          <a
            className={`transition-colors duration-150 py-1 border-b-2 whitespace-nowrap shrink-0 ${
              isPromoActive
                ? 'text-brand-crimsonBright border-brand-crimsonBright'
                : 'text-white hover:text-brand-crimsonBright border-transparent hover:border-brand-crimsonBright'
            }`}
            href="/promo"
            onClick={handlePromoLinkClick}
          >
            PROMO
          </a>
          <span className="text-brand-borderMuted" aria-hidden="true">
            ·
          </span>
          <a
            className="text-white hover:text-brand-crimsonBright transition-colors duration-150 py-1 border-b-2 border-transparent hover:border-brand-crimsonBright whitespace-nowrap shrink-0"
            href="/"
            onClick={(e) => handleHomeLinkClick(e, 'updates')}
          >
            SIGN UP
          </a>
          <span className="text-brand-borderMuted" aria-hidden="true">
            ·
          </span>
          <a
            className="text-white hover:text-brand-crimsonBright transition-colors duration-150 py-1 border-b-2 border-transparent hover:border-brand-crimsonBright whitespace-nowrap shrink-0"
            href={`mailto:${EVENT_CONTENT.brand.contactEmail}`}
          >
            CONTACT
          </a>
        </div>
      </div>
    </header>
  );
}
