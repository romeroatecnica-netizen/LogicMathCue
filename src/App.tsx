import { useEffect, useState } from 'react';
import { AdSlot } from './components/AdSlot';
import { AffiliateSection } from './components/AffiliateSection';
import { CookieBanner, loadSavedConsent, saveConsentChoice } from './components/CookieBanner';
import { Footer } from './components/Footer';
import { GameArena } from './components/GameArena';
import { Header } from './components/Header';
import { LegalPages } from './components/LegalPages';
import { RecordsPanel } from './components/RecordsPanel';
import { SeoEditorialSection } from './components/SeoEditorialSection';
import { applySeoToDocument, detectInitialLanguage } from './config/seo';
import { getChallengeFromUrl } from './engine/challengeUrl';
import { getTranslation } from './i18n';
import { LEGAL_LOCALES } from './i18n/legalLocales';
import type { ChallengePayload, LangCode, PageRoute, RoundSummaryData, StoredStats } from './types/game';
import { DEFAULT_STATS, loadStoredStats, saveStoredStats } from './utils/storage';

const VALID_PAGES: PageRoute[] = ['home', 'about', 'privacy', 'cookies', 'legal', 'contact'];

function detectInitialPage(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const raw = new URLSearchParams(window.location.search).get('page')?.toLowerCase();
  if (raw && VALID_PAGES.includes(raw as PageRoute)) {
    return raw as PageRoute;
  }
  return 'home';
}

export default function App() {
  const [lang, setLang] = useState<LangCode>(() => detectInitialLanguage());
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => detectInitialPage());
  const [incomingRival, setIncomingRival] = useState<ChallengePayload | null>(() => getChallengeFromUrl());
  const [stats, setStats] = useState<StoredStats>(() => loadStoredStats());
  const [consent, setConsent] = useState(() => loadSavedConsent());
  const [cookieModalOpen, setCookieModalOpen] = useState(() => loadSavedConsent() === null);

  const t = getTranslation(lang);
  const legal = LEGAL_LOCALES[lang] ?? LEGAL_LOCALES.en;

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(detectInitialPage());
      setLang(detectInitialLanguage());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Sync SEO metadata, <html lang>, dir="rtl" for Arabic, canonical, hreflang, and JSON-LD
  useEffect(() => {
    const pageTitleMap: Partial<Record<PageRoute, string>> = {
      about: legal.about.title,
      privacy: legal.privacy.title,
      cookies: legal.cookies.title,
      legal: legal.legal.title,
      contact: legal.contact.title,
    };
    applySeoToDocument(lang, t.seo, currentPage, pageTitleMap[currentPage]);
  }, [lang, t, legal, currentPage]);

  // Persist stats cleanly
  useEffect(() => {
    saveStoredStats(stats);
  }, [stats]);

  function handleNavigate(nextPage: PageRoute, hash?: string) {
    setCurrentPage(nextPage);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (nextPage === 'home') {
        url.searchParams.delete('page');
      } else {
        url.searchParams.set('page', nextPage);
      }
      const nextUrl = url.pathname + url.search + (hash ?? '');
      window.history.pushState({}, '', nextUrl);
      if (hash) {
        window.setTimeout(() => {
          const target = document.querySelector(hash);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }

  function handleChangeLang(nextLang: LangCode) {
    setLang(nextLang);
    try {
      window.localStorage.setItem('logicmathcue_lang_v1', nextLang);
    } catch {
      // Ignore storage restrictions
    }
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (nextLang === 'en') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', nextLang);
      }
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
  }

  function handleDismissRival() {
    setIncomingRival(null);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('c');
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
  }

  function handleSaveConsent(advertising: boolean) {
    const saved = saveConsentChoice(advertising);
    setConsent(saved);
    setCookieModalOpen(false);
  }

  function handleCompleteRound(summary: RoundSummaryData) {
    setStats((prev) => {
      const nextHistory = [
        {
          id: `${summary.seed}-${Date.now()}`,
          seed: summary.seed,
          mode: summary.mode,
          difficulty: summary.difficulty,
          length: summary.length,
          score: summary.score,
          correct: summary.correct,
          seconds: summary.seconds,
          bestStreak: summary.bestStreak,
          rivalScore: summary.rival?.p,
          completedAt: summary.completedAt,
        },
        ...prev.history,
      ].slice(0, 40);

      return {
        ...prev,
        bestScore: Math.max(prev.bestScore, summary.score),
        bestStreak: Math.max(prev.bestStreak, summary.bestStreak),
        totalPlayed: prev.totalPlayed + 1,
        totalCorrect: prev.totalCorrect + summary.correct,
        totalQuestions: prev.totalQuestions + summary.length,
        history: nextHistory,
      };
    });
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <Header
        lang={lang}
        t={t}
        legal={legal}
        currentPage={currentPage}
        onChangeLang={handleChangeLang}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {currentPage === 'home' ? (
          <>
            <GameArena
              lang={lang}
              t={t}
              incomingRival={incomingRival}
              onDismissRival={handleDismissRival}
              playerName={stats.playerName}
              onChangePlayerName={(name) => setStats((prev) => ({ ...prev, playerName: name }))}
              soundEnabled={stats.soundEnabled}
              onToggleSound={() => setStats((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))}
              onCompleteRound={handleCompleteRound}
            />

            <SeoEditorialSection t={t} legal={legal} />

            <RecordsPanel
              t={t}
              stats={stats}
              onUpdateNotes={(notes) => setStats((prev) => ({ ...prev, notes }))}
              onImportStats={(next) => setStats(next)}
              onClearStats={() => setStats(DEFAULT_STATS)}
            />

            <AffiliateSection lang={lang} t={t} />

            <AdSlot slotId="medianet-footer-leaderboard" label={t.ads.label} />
          </>
        ) : (
          <LegalPages
            page={currentPage}
            lang={lang}
            legal={legal}
            onNavigate={(p) => handleNavigate(p)}
            onOpenCookieSettings={() => setCookieModalOpen(true)}
          />
        )}
      </main>

      <Footer
        lang={lang}
        t={t}
        legal={legal}
        onNavigate={(p) => handleNavigate(p)}
        onOpenCookieSettings={() => setCookieModalOpen(true)}
      />

      <CookieBanner
        lang={lang}
        legal={legal}
        isOpen={cookieModalOpen}
        initialAdvertising={consent?.advertising ?? false}
        onSave={handleSaveConsent}
        onNavigate={(p) => handleNavigate(p)}
      />
    </div>
  );
}
