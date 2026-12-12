import { FormEvent, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { EMAIL_MAX_LENGTH, EMAIL_MIN_LENGTH, EMAIL_REGEX, saveNewsletterEmail } from '../firebase';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (
      trimmed.length < EMAIL_MIN_LENGTH ||
      trimmed.length > EMAIL_MAX_LENGTH ||
      !EMAIL_REGEX.test(trimmed)
    ) {
      setError('Please enter a valid email address for festival updates.');
      return;
    }

    setError(null);
    setIsSubmitting(true);
    try {
      await saveNewsletterEmail(trimmed, 'newsletter');
      setSubmittedEmail(trimmed);
      setEmail('');
    } catch {
      setError('Unable to save your email right now. Please try again in a moment.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="py-20 bg-brand-red text-white border-y-4 border-white relative overflow-hidden"
      data-purpose="festival-updates-signup"
      id="updates"
    >
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
          <path d="M0 0 L100 100 M100 0 L0 100 M50 0 L50 100 M0 50 L100 50" stroke="white" strokeWidth="10" />
        </svg>
      </div>

      <div className="container mx-auto px-8 sm:px-12 lg:px-16 xl:px-32 relative z-10">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div>
            <div className="inline-block bg-brand-deepBlue px-3 py-1 text-white font-headline font-black text-xs uppercase tracking-widest mb-3 border border-white">
              FESTIVAL UPDATES
            </div>
            <h3 className="font-headline text-4xl sm:text-5xl font-black uppercase tracking-tight text-white leading-none">
              STAY IN THE LOOP
            </h3>
            <p className="font-body text-sm text-white/90 mt-2 max-w-md font-medium">
              Receive lineup announcements, arrival details, and other festival news straight to your
              inbox.
            </p>
          </div>

          <div className="w-full md:w-auto">
            {submittedEmail ? (
              <div className="bg-brand-deepBlue border-4 border-white px-8 sm:px-12 lg:px-16 py-4 shadow-[6px_6px_0px_#000B26] max-w-md">
                <div className="flex items-center gap-3 text-emerald-400 font-headline font-black text-sm uppercase tracking-wider">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>WELCOME TO FREEDOM FEST</span>
                </div>
                <p className="font-mono text-xs text-slate-200 mt-1.5">
                  {submittedEmail} has been added to our festival update list.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedEmail(null)}
                  className="mt-3 text-[11px] font-headline font-bold uppercase tracking-widest text-brand-crimsonBright hover:text-white underline cursor-pointer"
                >
                  ADD ANOTHER ADDRESS
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="w-full md:w-auto flex flex-col gap-2">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    className="bg-brand-deepBlue border-4 border-white px-5 py-4 text-white font-headline text-sm focus:outline-none placeholder:text-slate-400 w-full sm:w-80 uppercase font-bold"
                    placeholder="ENTER YOUR EMAIL..."
                    type="email"
                    maxLength={EMAIL_MAX_LENGTH}
                    value={email}
                    disabled={isSubmitting}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    aria-label="Email address for Freedom Fest updates"
                    required
                  />
                  <button
                    className="bg-white hover:bg-brand-deepBlue hover:text-white text-brand-red font-headline font-black text-sm tracking-widest px-8 py-4 uppercase border-4 border-white whitespace-nowrap transition-colors shadow-[4px_4px_0px_#000B26] cursor-pointer disabled:opacity-60"
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'SAVING...' : 'JOIN THE LIST'}
                  </button>
                </div>
                {error && (
                  <p className="font-mono text-xs bg-brand-deepBlue text-white px-3 py-1.5 border border-white">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
