'use client';

import { useState, useSyncExternalStore } from 'react';
import { ShieldAlert, Wine } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '@/components/LanguageContext';

const AGE_KEY = 'dwp_age_verified_18';

function hasVerifiedCookie(): boolean {
  if (typeof document === 'undefined') return false;
  return document.cookie.split('; ').some((row) => row.startsWith(`${AGE_KEY}=1`));
}

function getAgeVerificationSnapshot(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.localStorage.getItem(AGE_KEY) === '1' || hasVerifiedCookie();
  } catch {
    return false;
  }
}

function subscribeAgeVerification(callback: () => void): () => void {
  window.addEventListener('storage', callback);
  window.addEventListener('dwp-age-verified', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('dwp-age-verified', callback);
  };
}

export function AgeGateModal() {
  const { locale, setLocale, t } = useLanguage();
  const [denied, setDenied] = useState(false);

  const isVerified = useSyncExternalStore(
    subscribeAgeVerification,
    getAgeVerificationSnapshot,
    () => true
  );

  const handleConfirm = () => {
    try {
      window.localStorage.setItem(AGE_KEY, '1');
      document.cookie = `${AGE_KEY}=1; path=/; max-age=2592000; SameSite=Lax`;
      window.dispatchEvent(new Event('dwp-age-verified'));
    } catch {
      // Ignore storage errors
    }
  };

  const handleDecline = () => {
    setDenied(true);
  };

  if (isVerified) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="age-gate-title"
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#121110]/95 p-4 backdrop-blur-sm"
      >
        <div className="w-full max-w-lg border border-[#3A322B] bg-[#F6F3EE] p-8 text-[#121110] shadow-2xl sm:p-10">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-[#9A5114]">
              <Wine className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs tracking-wider">{t.ageGate.kicker}</span>
            </div>
            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className="inline-flex items-center border border-[#D4C9BA] bg-white p-0.5 shrink-0"
            >
              <button
                type="button"
                onClick={() => setLocale('pl')}
                className={`cursor-pointer px-2 py-1 font-mono text-[11px] font-medium ${
                  locale === 'pl' ? 'bg-[#121110] text-white' : 'text-[#5C5349]'
                }`}
              >
                PL
              </button>
              <button
                type="button"
                onClick={() => setLocale('en')}
                className={`cursor-pointer px-2 py-1 font-mono text-[11px] font-medium ${
                  locale === 'en' ? 'bg-[#121110] text-white' : 'text-[#5C5349]'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {denied ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3 border border-[#DDD4C7] bg-white p-4">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#9A5114]" aria-hidden="true" />
                <div>
                  <h2 id="age-gate-title" className="font-serif text-2xl font-semibold text-[#121110]">
                    {t.ageGate.deniedTitle}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A433C]">
                    {t.ageGate.deniedBody}
                  </p>
                </div>
              </div>
              <a
                href="https://www.google.pl"
                className="inline-flex w-full items-center justify-center bg-[#121110] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#2A2623]"
              >
                {t.ageGate.exitLink}
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="space-y-3">
                <h2
                  id="age-gate-title"
                  className="font-serif text-3xl font-semibold tracking-tight text-[#121110]"
                >
                  {t.ageGate.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#4A433C]">
                  {t.ageGate.bodyPrefix}{' '}
                  <strong className="font-semibold text-[#121110]">{t.brandName}</strong>.{' '}
                  {t.ageGate.bodySuffix}
                </p>
              </div>

              <div className="border-t border-b border-[#DDD4C7] py-4 text-xs leading-relaxed text-[#5C5349]">
                {t.ageGate.notice}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleConfirm}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center bg-[#121110] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#2C2723] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5114]"
                >
                  {t.ageGate.confirmBtn}
                </button>
                <button
                  type="button"
                  onClick={handleDecline}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center border border-[#C6BBA9] bg-white px-6 py-3.5 text-sm font-medium text-[#121110] transition-colors hover:border-[#121110] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121110]"
                >
                  {t.ageGate.declineBtn}
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
