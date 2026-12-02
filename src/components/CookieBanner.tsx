import { useState } from 'react';
import type { LegalStrings } from '../i18n/legalLocales';
import type { LangCode, PageRoute } from '../types/game';

export interface ConsentState {
  essential: true;
  advertising: boolean;
  decidedAt: string;
}

const CONSENT_STORAGE_KEY = 'logicmathcue_consent_v1';

export function loadSavedConsent(): ConsentState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    if (typeof parsed.advertising !== 'boolean') return null;
    return {
      essential: true,
      advertising: parsed.advertising,
      decidedAt: typeof parsed.decidedAt === 'string' ? parsed.decidedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveConsentChoice(advertising: boolean): ConsentState {
  const next: ConsentState = {
    essential: true,
    advertising,
    decidedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

interface CookieBannerProps {
  lang: LangCode;
  legal: LegalStrings;
  isOpen: boolean;
  initialAdvertising: boolean;
  onSave: (advertising: boolean) => void;
  onNavigate: (page: PageRoute) => void;
}

export function CookieBanner({
  lang,
  legal,
  isOpen,
  initialAdvertising,
  onSave,
  onNavigate,
}: CookieBannerProps) {
  const [showCustomize, setShowCustomize] = useState(false);
  const [adsAllowed, setAdsAllowed] = useState(initialAdvertising);

  if (!isOpen) return null;

  function buildHref(page: PageRoute): string {
    const params = new URLSearchParams();
    if (lang !== 'en') params.set('lang', lang);
    params.set('page', page);
    return `/?${params.toString()}`;
  }

  return (
    <aside
      role="dialog"
      aria-label={legal.consent.title}
      className="no-print fixed bottom-0 inset-x-0 z-50 border-t border-[#CBD5E1] bg-white shadow-lg"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-4 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1 max-w-3xl">
            <h2 className="font-display text-sm font-bold text-slate-900">{legal.consent.title}</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              {legal.consent.description}{' '}
              <a
                href={buildHref('privacy')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('privacy');
                }}
                className="text-[#1E40AF] font-semibold hover:underline"
              >
                {legal.consent.privacyLink}
              </a>
              {' · '}
              <a
                href={buildHref('cookies')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('cookies');
                }}
                className="text-[#1E40AF] font-semibold hover:underline"
              >
                {legal.consent.cookiesLink}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowCustomize((v) => !v)}
              className="px-3.5 py-2 min-h-[40px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-slate-700 hover:border-slate-300 cursor-pointer whitespace-nowrap"
            >
              {legal.consent.customize}
            </button>
            <button
              type="button"
              onClick={() => onSave(false)}
              className="px-3.5 py-2 min-h-[40px] rounded-lg border border-[#E2E8F0] bg-white text-xs font-semibold text-slate-800 hover:border-slate-400 cursor-pointer whitespace-nowrap"
            >
              {legal.consent.rejectNonEssential}
            </button>
            <button
              type="button"
              onClick={() => onSave(true)}
              className="px-4 py-2 min-h-[40px] rounded-lg bg-[#1E40AF] text-white text-xs font-semibold hover:bg-blue-900 cursor-pointer whitespace-nowrap"
            >
              {legal.consent.acceptAll}
            </button>
          </div>
        </div>

        {showCustomize && (
          <div className="pt-3 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            <div className="text-xs">
              <div className="font-semibold text-slate-900">{legal.consent.essentialLabel}</div>
              <div className="text-slate-600">{legal.consent.essentialDesc}</div>
            </div>
            <div className="flex items-center justify-between gap-3 text-xs">
              <div>
                <label htmlFor="lmc-ads-consent" className="font-semibold text-slate-900 block">
                  {legal.consent.adsLabel}
                </label>
                <span className="text-slate-600">{legal.consent.adsDesc}</span>
              </div>
              <input
                id="lmc-ads-consent"
                type="checkbox"
                checked={adsAllowed}
                onChange={(e) => setAdsAllowed(e.target.checked)}
                className="w-4 h-4 accent-[#1E40AF] shrink-0 cursor-pointer"
              />
            </div>
            <div className="sm:col-span-2 flex justify-end">
              <button
                type="button"
                onClick={() => onSave(adsAllowed)}
                className="px-4 py-2 min-h-[38px] rounded-lg bg-[#059669] text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer whitespace-nowrap"
              >
                {legal.consent.savePrefs}
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
