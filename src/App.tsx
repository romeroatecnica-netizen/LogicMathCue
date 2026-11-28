import { useEffect, useState } from 'react';
import { AdSlot } from './components/AdSlot';
import { AffiliateSection } from './components/AffiliateSection';
import { Footer } from './components/Footer';
import { GameArena } from './components/GameArena';
import { Header } from './components/Header';
import { RecordsPanel } from './components/RecordsPanel';
import { SeoEditorialSection } from './components/SeoEditorialSection';
import { applySeoToDocument, detectInitialLanguage } from './config/seo';
import { getChallengeFromUrl } from './engine/challengeUrl';
import { getTranslation } from './i18n';
import type { ChallengePayload, LangCode, RoundSummaryData, StoredStats } from './types/game';
import { DEFAULT_STATS, loadStoredStats, saveStoredStats } from './utils/storage';

export default function App() {
  const [lang, setLang] = useState<LangCode>(() => detectInitialLanguage());
  const [incomingRival, setIncomingRival] = useState<ChallengePayload | null>(() => getChallengeFromUrl());
  const [stats, setStats] = useState<StoredStats>(() => loadStoredStats());

  const t = getTranslation(lang);

  // Sync SEO metadata, <html lang>, dir="rtl" for Arabic, canonical, hreflang, and JSON-LD
  useEffect(() => {
    applySeoToDocument(lang, t.seo);
  }, [lang, t]);

  // Persist stats cleanly
  useEffect(() => {
    saveStoredStats(stats);
  }, [stats]);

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
      <Header lang={lang} t={t} onChangeLang={handleChangeLang} />

      <main className="flex-1">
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

        <AdSlot slotId="medianet-mid-leaderboard" label={t.ads.label} />

        <RecordsPanel
          t={t}
          stats={stats}
          onUpdateNotes={(notes) => setStats((prev) => ({ ...prev, notes }))}
          onImportStats={(next) => setStats(next)}
          onClearStats={() => setStats(DEFAULT_STATS)}
        />

        <AffiliateSection lang={lang} t={t} />

        <SeoEditorialSection t={t} />

        <AdSlot slotId="medianet-footer-leaderboard" label={t.ads.label} />
      </main>

      <Footer t={t} />
    </div>
  );
}
