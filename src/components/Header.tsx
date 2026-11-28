import { Globe } from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../config/seo';
import type { TranslationBundle } from '../i18n/types';
import type { LangCode } from '../types/game';

interface HeaderProps {
  lang: LangCode;
  t: TranslationBundle;
  onChangeLang: (lang: LangCode) => void;
}

export function Header({ lang, t, onChangeLang }: HeaderProps) {
  return (
    <header className="no-print border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href={lang === 'en' ? '/' : `/?lang=${lang}`}
          className="font-display text-xl font-extrabold tracking-tight text-[#1E40AF] whitespace-nowrap shrink-0"
        >
          LogicMathCue
        </a>

        {/* Zone 2: Concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <a href="#play" className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0">
            {t.nav.play}
          </a>
          <a href="#modes" className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0">
            {t.nav.modes}
          </a>
          <a href="#records" className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0">
            {t.nav.records}
          </a>
          <a href="#guide" className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0">
            {t.nav.guide}
          </a>
        </nav>

        {/* Zone 3: Single primary utility control (Language selector) */}
        <div className="flex items-center shrink-0">
          <label htmlFor="lmc-lang-select" className="sr-only">
            {t.nav.languageLabel}
          </label>
          <div className="relative flex items-center">
            <Globe className="w-4 h-4 text-slate-500 pointer-events-none absolute start-2.5" aria-hidden="true" />
            <select
              id="lmc-lang-select"
              value={lang}
              onChange={(e) => onChangeLang(e.target.value as LangCode)}
              aria-label={t.nav.languageLabel}
              className="ps-8 pe-3 py-1.5 min-h-[40px] text-xs font-semibold text-slate-800 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg hover:border-slate-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] cursor-pointer"
            >
              {SUPPORTED_LANGUAGES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.nativeName} ({item.code.toUpperCase()})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
}
