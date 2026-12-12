import { ExternalLink } from 'lucide-react';
import { ProfileLink } from '../data/types';
import { PlatformIcon } from './ProfileDetailPage';

export function getMainProfileLinks(links?: ProfileLink[], max = 2): ProfileLink[] {
  if (!links || links.length === 0) return [];

  const picked: ProfileLink[] = [];
  const seenNonWebsitePlatforms = new Set<string>();

  for (const link of links) {
    if (picked.length >= max) break;
    if (link.platform !== 'website' && seenNonWebsitePlatforms.has(link.platform)) {
      continue;
    }
    picked.push(link);
    if (link.platform !== 'website') {
      seenNonWebsitePlatforms.add(link.platform);
    }
  }

  if (picked.length < max) {
    for (const link of links) {
      if (picked.length >= max) break;
      if (!picked.includes(link)) {
        picked.push(link);
      }
    }
  }

  return picked;
}

export function ProfileMainLinks({ links }: { links?: ProfileLink[] }) {
  const mainLinks = getMainProfileLinks(links, 2);
  if (mainLinks.length === 0) return null;

  return (
    <div
      className={`mt-4 grid gap-2 relative z-10 ${
        mainLinks.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
      }`}
    >
      {mainLinks.map((link) => (
        <a
          key={`${link.platform}-${link.url}`}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          title={link.label}
          onClick={(e) => e.stopPropagation()}
          className="group/link flex items-center justify-between gap-2 bg-brand-deepBlue hover:bg-brand-red border border-brand-borderMuted hover:border-white px-2.5 py-2 text-white transition-colors min-w-0"
        >
          <span className="flex items-center gap-1.5 min-w-0">
            <span className="text-brand-crimsonBright group-hover/link:text-white transition-colors shrink-0">
              <PlatformIcon platform={link.platform} />
            </span>
            <span className="font-headline text-[11px] font-black uppercase tracking-wide truncate">
              {link.label}
            </span>
          </span>
          <ExternalLink className="w-3 h-3 text-slate-300 shrink-0" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
