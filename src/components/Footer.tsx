import { ENABLE_FOOTER_BOTTOM_BAR, EVENT_CONTENT } from '../data/eventContent';
import { ProtocolDocument } from '../data/protocols';

interface FooterProps {
  onOpenProtocol: (docId: ProtocolDocument['id']) => void;
  onOpenOrganiserList: () => void;
}

export function Footer({ onOpenProtocol, onOpenOrganiserList }: FooterProps) {
  if (!ENABLE_FOOTER_BOTTOM_BAR) {
    return null;
  }

  return (
    <footer
      className="bg-brand-deepBlue text-slate-300 font-body text-xs py-8 border-brand-red border-t-4"
      data-purpose="page-footer"
    >
      <div className="container mx-auto px-8 sm:px-12 lg:px-16 xl:px-32">
        <div className="flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-400 font-mono bg-brand-navy p-4 border border-brand-borderMuted">
          <div>{EVENT_CONTENT.brand.copyright}</div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4 md:mt-0 font-bold uppercase">
            <button
              type="button"
              onClick={() => onOpenProtocol('charter')}
              className="hover:text-white uppercase cursor-pointer"
            >
              COMMUNITY CHARTER
            </button>
            <span aria-hidden="true">•</span>
            <button
              type="button"
              onClick={() => onOpenProtocol('privacy')}
              className="hover:text-white uppercase cursor-pointer"
            >
              PRIVACY NOTICE
            </button>
            <span aria-hidden="true">•</span>
            <button
              type="button"
              onClick={() => onOpenProtocol('media')}
              className="hover:text-white uppercase cursor-pointer"
            >
              PRESS &amp; MEDIA
            </button>
            <span aria-hidden="true">•</span>
            <button
              type="button"
              onClick={onOpenOrganiserList}
              className="hover:text-white uppercase cursor-pointer"
            >
              ORGANISER LIST
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
