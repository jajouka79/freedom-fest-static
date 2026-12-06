import { useState } from 'react';
import { ProtocolDocument } from '../data/festivalData';
import { FestivalLogo, UnionJackSvg } from './BritishFlags';

interface FooterProps {
  onOpenProtocol: (docId: ProtocolDocument['id']) => void;
}

export function Footer({ onOpenProtocol }: FooterProps) {
  const [networkFeedback, setNetworkFeedback] = useState<string | null>(null);

  const handleShareAction = async (action: 'share' | 'campaign' | 'forum') => {
    if (action === 'share') {
      try {
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(window.location.href);
        }
        setNetworkFeedback('DISPATCH LINK COPIED TO CLIPBOARD');
      } catch {
        setNetworkFeedback('DISPATCH LINK READY TO SHARE');
      }
      window.setTimeout(() => setNetworkFeedback(null), 3000);
      return;
    }

    if (action === 'campaign') {
      onOpenProtocol('signal');
      return;
    }

    onOpenProtocol('charter');
  };

  return (
    <footer
      className="bg-brand-deepBlue text-slate-300 font-body text-xs py-16 border-brand-red border-t-4"
      data-purpose="page-footer"
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b-2 border-brand-borderMuted">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <a className="inline-flex items-center gap-3.5 group cursor-pointer mb-2" href="#top">
                <FestivalLogo className="w-auto object-contain h-36 md:h-44" />
              </a>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed font-medium">
              UK&apos;s premier destination for radical thought, uncompromising sound, and the
              celebration of human potential. A Great British Uprising since 2018.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="w-16 h-8 bg-white overflow-hidden p-[1px] border-2 border-white shadow-[2px_2px_0px_#000] inline-block">
                <UnionJackSvg />
              </div>
              <span className="font-headline font-black text-white text-xs tracking-widest">
                [GB] BRITISH SOVEREIGNTY
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-headline text-sm font-black tracking-[0.25em] uppercase mb-4 text-brand-crimsonBright">
              // COMMAND &amp; STAGES
            </h4>
            <ul className="space-y-2.5 font-headline font-bold text-xs uppercase tracking-wider">
              <li>
                <a className="hover:text-white transition" href="#lineup">
                  Lineup 2024
                </a>
              </li>
              <li>
                <a className="hover:text-white transition" href="#speakers">
                  Speakers &amp; Debaters
                </a>
              </li>
              <li>
                <a className="hover:text-white transition" href="#pillars">
                  The 4 Pillars Declaration
                </a>
              </li>
              <li>
                <a className="hover:text-white transition" href="#tickets">
                  Mobilisation Passes
                </a>
              </li>
              <li>
                <a className="hover:text-white transition" href="#location">
                  Secret Grounds Logistics
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline text-sm font-black tracking-[0.25em] uppercase mb-4 text-brand-crimsonBright">
              // MANIFESTO DOSSIERS
            </h4>
            <ul className="space-y-2.5 font-headline font-bold text-xs uppercase tracking-wider">
              <li>
                <a className="hover:text-white transition" href="#pillars">
                  Sovereignty of Speech
                </a>
              </li>
              <li>
                <a className="hover:text-white transition" href="#pillars">
                  Decentralized Sound
                </a>
              </li>
              <li>
                <a className="hover:text-white transition" href="#pillars">
                  Counter-Culture Comedy
                </a>
              </li>
              <li>
                <a className="hover:text-white transition" href="#pillars">
                  British Food &amp; Farm Liberty
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenProtocol('signal')}
                  className="hover:text-white transition uppercase cursor-pointer text-left"
                >
                  Signal Channel Broadcast
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline text-sm font-black tracking-[0.25em] uppercase mb-4 text-brand-crimsonBright">
              // RESISTANCE NETWORK
            </h4>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Operated independently by Freedom Fest UK. Event strictly complies with historic
              British common law rights of peaceful assembly.
            </p>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => handleShareAction('share')}
                aria-label="Copy dispatch link"
                className="text-brand-crimsonBright hover:text-white hover:scale-110 transition-transform cursor-pointer"
              >
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  share
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleShareAction('campaign')}
                aria-label="Open Signal Broadcast info"
                className="text-brand-crimsonBright hover:text-white hover:scale-110 transition-transform cursor-pointer"
              >
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  campaign
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleShareAction('forum')}
                aria-label="Open Common Law Charter"
                className="text-brand-crimsonBright hover:text-white hover:scale-110 transition-transform cursor-pointer"
              >
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  forum
                </span>
              </button>
            </div>
            {networkFeedback && (
              <p className="mt-3 font-mono text-[11px] text-emerald-400 font-bold">
                {networkFeedback}
              </p>
            )}
          </div>
        </div>

        <div className="mt-8 pt-6 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-400 font-mono bg-brand-navy p-4 border border-brand-borderMuted">
          <div>© 2024 FREEDOM FEST LEICESTERSHIRE. UNCOMPROMISING VOICE.</div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4 md:mt-0 font-bold uppercase">
            <button
              type="button"
              onClick={() => onOpenProtocol('charter')}
              className="hover:text-white uppercase cursor-pointer"
            >
              COMMON LAW CHARTER
            </button>
            <span aria-hidden="true">•</span>
            <button
              type="button"
              onClick={() => onOpenProtocol('privacy')}
              className="hover:text-white uppercase cursor-pointer"
            >
              PRIVACY PROTOCOL
            </button>
            <span aria-hidden="true">•</span>
            <button
              type="button"
              onClick={() => onOpenProtocol('media')}
              className="hover:text-white uppercase cursor-pointer"
            >
              MEDIA DOSSIER
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
