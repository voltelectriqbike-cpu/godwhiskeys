'use client';

import React, { createContext, useContext, useEffect, useSyncExternalStore } from 'react';
import { UI_DICTIONARY, type Locale, type UiDictionary } from '@/lib/i18n';
import type { Currency } from '@/lib/format';

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  currency: Currency;
  t: UiDictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const LANG_KEY = 'dwp_locale';

function readCookieValue(key: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${key}=`));
  return match ? match.split('=')[1] : null;
}

function getLocaleSnapshot(): Locale {
  if (typeof window === 'undefined') return 'pl';
  try {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get('lang');
    if (queryLang === 'en' || queryLang === 'pl') {
      return queryLang;
    }
    const stored = window.localStorage.getItem(LANG_KEY);
    if (stored === 'en' || stored === 'pl') {
      return stored;
    }
    const cookieVal = readCookieValue(LANG_KEY);
    return cookieVal === 'en' || cookieVal === 'pl' ? cookieVal : 'pl';
  } catch {
    return 'pl';
  }
}

function subscribeLocale(callback: () => void): () => void {
  window.addEventListener('storage', callback);
  window.addEventListener('dwp-locale-changed', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('dwp-locale-changed', callback);
  };
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    () => 'pl' as Locale
  );

  const currency: Currency = locale === 'en' ? 'GBP' : 'PLN';

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (nextLocale: Locale) => {
    try {
      window.localStorage.setItem(LANG_KEY, nextLocale);
      document.cookie = `${LANG_KEY}=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
      window.dispatchEvent(new Event('dwp-locale-changed'));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        currency,
        t: UI_DICTIONARY[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
