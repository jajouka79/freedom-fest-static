import { useCallback, useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import { Copy, Download, LogOut, RefreshCw, ShieldCheck, Trash2, X } from 'lucide-react';
import {
  SubscriberRecord,
  fetchSubscribers,
  removeSubscriber,
  signInOrganiserWithGoogle,
  signOutOrganiser,
  subscribeOrganiserAuth,
} from '../firebase';
import { StGeorgeCrossSvg } from './BritishFlags';

interface SubscribersAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SubscribersAdminModal({ isOpen, onClose }: SubscribersAdminModalProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [subscribers, setSubscribers] = useState<SubscriberRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedFeedback, setCopiedFeedback] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeOrganiserAuth((nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const loadList = useCallback(async () => {
    if (!authReady || !user) return;
    setLoading(true);
    setError(null);
    try {
      const items = await fetchSubscribers();
      setSubscribers(items);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('Missing or insufficient permissions') || msg.includes('permission-denied')) {
        setError(
          `Signed in as ${user.email ?? 'unknown account'}, which is not authorised to view the mailing list.`
        );
      } else {
        setError('Could not load the subscriber list. Please try again.');
      }
      setSubscribers([]);
    } finally {
      setLoading(false);
    }
  }, [authReady, user]);

  useEffect(() => {
    if (isOpen && authReady && user) {
      void loadList();
    } else if (!user) {
      setSubscribers([]);
      setError(null);
    }
  }, [isOpen, authReady, user, loadList]);

  const uniqueEmails = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const sub of subscribers) {
      const normalized = sub.email.trim().toLowerCase();
      if (normalized && !seen.has(normalized)) {
        seen.add(normalized);
        list.push(normalized);
      }
    }
    return list;
  }, [subscribers]);

  if (!isOpen) return null;

  const handleSignIn = async () => {
    setError(null);
    try {
      await signInOrganiserWithGoogle();
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      if (code === 'auth/unauthorized-domain') {
        setError(
          'This domain is not yet added to Firebase Auth Authorized Domains. Add it in Firebase Console → Authentication → Settings.'
        );
      } else if (code !== 'auth/popup-closed-by-user') {
        setError('Google sign-in could not be completed. Please allow popups and try again.');
      }
    }
  };

  const handleDownloadCsv = () => {
    const rows = [
      'email,source,subscribed_at',
      ...subscribers.map((item) => {
        const dateStr = item.createdAt ? item.createdAt.toISOString() : '';
        return `"${item.email.replace(/"/g, '""')}","${item.source}","${dateStr}"`;
      }),
    ];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'freedom-fest-mailing-list.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyEmails = async () => {
    if (uniqueEmails.length === 0) return;
    try {
      await navigator.clipboard.writeText(uniqueEmails.join(', '));
      setCopiedFeedback(true);
      window.setTimeout(() => setCopiedFeedback(false), 2500);
    } catch {
      setError('Unable to copy automatically — please use Download CSV.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await removeSubscriber(id);
      setSubscribers((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setError('Unable to remove that entry right now.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-deepBlue/85 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="organiser-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-brand-navy border-4 border-white shadow-[12px_12px_0px_0px_#C8102E] w-full max-w-3xl relative my-8">
        <div className="h-2.5 w-full bg-white overflow-hidden">
          <StGeorgeCrossSvg thin />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 pb-5 border-b-2 border-brand-borderMuted">
            <div>
              <span className="text-brand-crimsonBright text-xs font-mono font-black tracking-widest uppercase block">
                // ORGANISER MAILING LIST · FIREBASE FIRESTORE
              </span>
              <h3
                id="organiser-modal-title"
                className="font-headline text-2xl sm:text-3xl font-black text-white uppercase mt-1"
              >
                SUBSCRIBER EMAIL LIST
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close subscriber list"
              className="p-2 bg-brand-deepBlue border-2 border-brand-borderMuted hover:border-white text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {!authReady ? (
            <div className="py-12 text-center font-mono text-xs text-slate-300">
              CHECKING SESSION...
            </div>
          ) : !user ? (
            <div className="py-10 text-center space-y-5">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-brand-deepBlue border-2 border-white text-brand-crimsonBright">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div className="max-w-md mx-auto space-y-2">
                <h4 className="font-headline text-xl font-black uppercase text-white">
                  ORGANISER SIGN-IN REQUIRED
                </h4>
                <p className="font-body text-xs text-slate-300 leading-relaxed">
                  Visitor email addresses are protected in Firestore. Sign in with your verified
                  organiser Google account to view and export the mailing list.
                </p>
              </div>
              {error && (
                <p className="font-mono text-xs bg-brand-red/20 border-2 border-brand-crimsonBright px-4 py-2 text-white max-w-md mx-auto">
                  {error}
                </p>
              )}
              <button
                type="button"
                onClick={handleSignIn}
                className="bg-brand-red hover:bg-brand-crimsonBright text-white font-headline font-black text-sm tracking-widest px-8 py-4 uppercase border-2 border-white shadow-[4px_4px_0px_#000B26] cursor-pointer"
              >
                SIGN IN WITH GOOGLE
              </button>
            </div>
          ) : (
            <div className="pt-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-brand-deepBlue border-2 border-brand-borderMuted p-4">
                <div className="font-mono text-xs">
                  <span className="text-slate-400">SIGNED IN AS: </span>
                  <span className="text-white font-bold">{user.email}</span>
                  <span className="text-slate-400 block sm:inline sm:ml-3">
                    UNIQUE EMAILS: <strong className="text-emerald-400">{uniqueEmails.length}</strong>
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void loadList()}
                    disabled={loading}
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-brand-navy border border-brand-borderMuted hover:border-white font-headline font-bold text-xs uppercase text-white cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                    <span>REFRESH</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyEmails}
                    disabled={uniqueEmails.length === 0}
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-brand-navy border border-brand-borderMuted hover:border-white font-headline font-bold text-xs uppercase text-white cursor-pointer disabled:opacity-50"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedFeedback ? 'COPIED' : 'COPY ALL'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadCsv}
                    disabled={subscribers.length === 0}
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-white text-brand-royal hover:bg-brand-red hover:text-white border border-white font-headline font-black text-xs uppercase cursor-pointer disabled:opacity-50"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>EXPORT CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void signOutOrganiser()}
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-brand-navy border border-brand-borderMuted hover:border-brand-crimsonBright font-headline font-bold text-xs uppercase text-slate-300 hover:text-white cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>SIGN OUT</span>
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-brand-red/20 border-2 border-brand-crimsonBright px-4 py-3 font-mono text-xs text-white font-bold">
                  {error}
                </div>
              )}

              {loading ? (
                <div className="py-10 text-center font-mono text-xs text-slate-300">
                  LOADING SUBSCRIBERS...
                </div>
              ) : subscribers.length === 0 ? (
                <div className="py-10 text-center bg-brand-deepBlue border-2 border-brand-borderMuted font-mono text-xs text-slate-300">
                  NO SUBSCRIBER EMAILS RECORDED YET.
                </div>
              ) : (
                <div className="max-h-[45vh] overflow-y-auto divide-y divide-brand-borderMuted border-2 border-brand-borderMuted bg-brand-deepBlue">
                  {subscribers.map((entry) => (
                    <div
                      key={entry.id}
                      className="px-4 py-3 flex items-center justify-between gap-4 text-xs font-mono"
                    >
                      <div className="min-w-0">
                        <div className="text-white font-bold truncate">{entry.email}</div>
                        <div className="text-[11px] text-slate-400">
                          {entry.source.toUpperCase()}
                          {entry.createdAt
                            ? ` · ${entry.createdAt.toLocaleDateString('en-GB', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric',
                              })}`
                            : ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleDelete(entry.id)}
                        aria-label={`Delete ${entry.email}`}
                        className="p-2 text-slate-400 hover:text-brand-crimsonBright transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
