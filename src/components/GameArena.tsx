import {
  CheckCircle2,
  Copy,
  HelpCircle,
  Lightbulb,
  MessageCircle,
  Play,
  Printer,
  RotateCcw,
  Swords,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { buildChallengeShareUrl, buildWhatsAppUrl } from '../engine/challengeUrl';
import { generateDeterministicRound } from '../engine/generator';
import { generateNewSeed } from '../engine/prng';
import type { TranslationBundle } from '../i18n/types';
import type {
  ChallengePayload,
  Difficulty,
  GameMode,
  LangCode,
  RoundAnswerRecord,
  RoundLength,
  RoundSummaryData,
} from '../types/game';
import { playCueTone } from '../utils/sound';
import { LogicMathSvg } from './LogicMathSvg';

type ArenaPhase = 'SETUP' | 'PLAYING' | 'SUMMARY';

interface GameArenaProps {
  lang: LangCode;
  t: TranslationBundle;
  incomingRival: ChallengePayload | null;
  onDismissRival: () => void;
  playerName: string;
  onChangePlayerName: (name: string) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onCompleteRound: (summary: RoundSummaryData) => void;
}

export function GameArena({
  lang,
  t,
  incomingRival,
  onDismissRival,
  playerName,
  onChangePlayerName,
  soundEnabled,
  onToggleSound,
  onCompleteRound,
}: GameArenaProps) {
  const [phase, setPhase] = useState<ArenaPhase>('SETUP');
  const [mode, setMode] = useState<GameMode>(incomingRival?.m ?? 'mixed');
  const [difficulty, setDifficulty] = useState<Difficulty>(incomingRival?.d ?? 'standard');
  const [length, setLength] = useState<RoundLength>(incomingRival?.l ?? 8);

  const [activeSeed, setActiveSeed] = useState<number>(() => incomingRival?.s ?? generateNewSeed());
  const [activeRival, setActiveRival] = useState<ChallengePayload | null>(incomingRival);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [hintOpen, setHintOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [numericInput, setNumericInput] = useState('');
  const [seconds, setSeconds] = useState(0);
  const [records, setRecords] = useState<RoundAnswerRecord[]>([]);
  const [resultsHistory, setResultsHistory] = useState<boolean[]>([]);
  const [summary, setSummary] = useState<RoundSummaryData | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [rematchSeed, setRematchSeed] = useState<number>(() => generateNewSeed());

  const startTimeRef = useRef<number>(0);

  // Sync incoming rival challenge if URL changes
  useEffect(() => {
    if (incomingRival) {
      setMode(incomingRival.m);
      setDifficulty(incomingRival.d);
      setLength(incomingRival.l);
      setActiveSeed(incomingRival.s);
      setActiveRival(incomingRival);
    }
  }, [incomingRival]);

  const items = useMemo(
    () => generateDeterministicRound(activeSeed, mode, difficulty, length, lang),
    [activeSeed, mode, difficulty, length, lang]
  );

  // Live timer while PLAYING and waiting for answer or during round
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    startTimeRef.current = Date.now() - seconds * 1000;
    const interval = window.setInterval(() => {
      const elapsed = Math.max(1, Math.floor((Date.now() - startTimeRef.current) / 1000));
      setSeconds(elapsed);
    }, 250);
    return () => window.clearInterval(interval);
  }, [phase]);

  const currentItem = items[currentIdx];
  const hintCost = difficulty === 'challenge' ? 45 : 30;
  const basePoints = difficulty === 'challenge' ? 150 : 100;

  function startRound(useRival?: ChallengePayload | null) {
    const targetRival = useRival ?? null;
    const roundSeed = targetRival ? targetRival.s : generateNewSeed();
    const roundMode = targetRival ? targetRival.m : mode;
    const roundDiff = targetRival ? targetRival.d : difficulty;
    const roundLen = targetRival ? targetRival.l : length;

    setMode(roundMode);
    setDifficulty(roundDiff);
    setLength(roundLen);
    setActiveSeed(roundSeed);
    setActiveRival(targetRival);
    setCurrentIdx(0);
    setScore(0);
    setCorrectCount(0);
    setWrongCount(0);
    setStreak(0);
    setBestStreak(0);
    setHintsUsed(0);
    setHintOpen(false);
    setSelectedOption(null);
    setNumericInput('');
    setSeconds(0);
    setRecords([]);
    setResultsHistory([]);
    setSummary(null);
    startTimeRef.current = Date.now();
    setPhase('PLAYING');
  }

  function handleRevealHint() {
    if (hintOpen || selectedOption !== null) return;
    setHintOpen(true);
    setHintsUsed((h) => h + 1);
    playCueTone('hint', soundEnabled);
  }

  function submitAnswer(chosenIdx: number) {
    if (!currentItem || selectedOption !== null) return;
    const isCorrect = chosenIdx === currentItem.correctIndex;
    const nextStreak = isCorrect ? streak + 1 : 0;
    const nextBestStreak = Math.max(bestStreak, nextStreak);
    const streakBonus = isCorrect ? (nextStreak - 1) * 25 : 0;
    const earnedRaw = isCorrect ? basePoints + streakBonus - (hintOpen ? hintCost : 0) : 0;
    const earned = Math.max(0, earnedRaw);

    setSelectedOption(chosenIdx);
    setScore((s) => s + earned);
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      playCueTone('correct', soundEnabled);
    } else {
      setWrongCount((w) => w + 1);
      playCueTone('wrong', soundEnabled);
    }
    setStreak(nextStreak);
    setBestStreak(nextBestStreak);
    setResultsHistory((prev) => [...prev, isCorrect]);

    const rec: RoundAnswerRecord = {
      itemId: currentItem.id,
      category: currentItem.category,
      prompt: currentItem.prompt,
      chosenOption: currentItem.options[chosenIdx] ?? '',
      correctOption: currentItem.options[currentItem.correctIndex] ?? '',
      isCorrect,
      usedHint: hintOpen,
      pointsEarned: earned,
      explanation: currentItem.explanation,
    };
    setRecords((prev) => [...prev, rec]);
  }

  function handleNumericSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!currentItem || currentItem.numericAnswer === undefined || selectedOption !== null) return;
    const parsed = Number(numericInput.trim());
    if (!Number.isFinite(parsed)) return;
    if (parsed === currentItem.numericAnswer) {
      submitAnswer(currentItem.correctIndex);
    } else {
      // Pick first wrong option index to record an incorrect attempt
      const wrongIdx = currentItem.options.findIndex((_, idx) => idx !== currentItem.correctIndex);
      submitAnswer(wrongIdx >= 0 ? wrongIdx : 0);
    }
  }

  function handleNext() {
    if (currentIdx + 1 < items.length) {
      setCurrentIdx((idx) => idx + 1);
      setHintOpen(false);
      setSelectedOption(null);
      setNumericInput('');
    } else {
      const finalSeconds = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
      const finished: RoundSummaryData = {
        seed: activeSeed,
        mode,
        difficulty,
        length,
        score,
        correct: correctCount,
        wrong: wrongCount,
        bestStreak,
        seconds: finalSeconds,
        hintsUsed,
        records,
        rival: activeRival,
        playerName: playerName.trim() || undefined,
        completedAt: new Date().toISOString(),
      };
      setSeconds(finalSeconds);
      setSummary(finished);
      setRematchSeed(generateNewSeed());
      setPhase('SUMMARY');
      playCueTone('finish', soundEnabled);
      onCompleteRound(finished);
    }
  }

  // Keyboard shortcuts 1-4 and Enter while PLAYING
  useEffect(() => {
    if (phase !== 'PLAYING' || !currentItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      if (selectedOption === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < currentItem.options.length) {
          e.preventDefault();
          submitAnswer(idx);
        }
      } else if (selectedOption !== null && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  function copyWithFeedback(id: string, text: string) {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedId(id);
        window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2200);
      }).catch(() => {});
    }
  }

  const modeLabel = t.setup.modes[mode];
  const diffLabel = difficulty === 'challenge' ? t.setup.challenge : t.setup.standard;

  const freshShareUrl = buildChallengeShareUrl(
    { v: 1, s: activeSeed, m: mode, d: difficulty, l: length, n: playerName.trim() || undefined },
    lang
  );

  // Summary share links
  const summaryShareUrl = summary
    ? buildChallengeShareUrl(
        {
          v: 1,
          s: summary.seed,
          m: summary.mode,
          d: summary.difficulty,
          l: summary.length,
          p: summary.score,
          c: summary.correct,
          t: summary.length,
          sec: summary.seconds,
          st: summary.bestStreak,
          n: summary.playerName,
        },
        lang
      )
    : '';

  const rematchShareUrl = summary
    ? buildChallengeShareUrl(
        {
          v: 1,
          s: rematchSeed,
          m: summary.mode,
          d: summary.difficulty,
          l: summary.length,
          p: summary.score,
          c: summary.correct,
          t: summary.length,
          sec: summary.seconds,
          st: summary.bestStreak,
          n: summary.playerName,
        },
        lang
      )
    : '';

  const summaryWhatsAppMessage = summary
    ? t.summary.whatsAppTemplate
        .replace('{score}', String(summary.score))
        .replace('{correct}', String(summary.correct))
        .replace('{total}', String(summary.length))
        .replace('{streak}', String(summary.bestStreak))
        .replace('{seconds}', String(summary.seconds))
        .replace('{mode}', t.setup.modes[summary.mode])
        .replace('{difficulty}', summary.difficulty === 'challenge' ? t.setup.challenge : t.setup.standard)
        .replace('{url}', summaryShareUrl)
    : '';

  const rematchWhatsAppMessage = summary
    ? t.summary.whatsAppRematchTemplate
        .replace('{score}', String(summary.score))
        .replace('{correct}', String(summary.correct))
        .replace('{total}', String(summary.length))
        .replace('{seconds}', String(summary.seconds))
        .replace('{url}', rematchShareUrl)
    : '';

  // Rival comparison calculation
  const rivalOutcome = useMemo(() => {
    if (!summary?.rival || typeof summary.rival.p !== 'number') return null;
    const rp = summary.rival.p;
    const rsec = summary.rival.sec ?? 9999;
    if (summary.score > rp) return 'win' as const;
    if (summary.score < rp) return 'loss' as const;
    if (summary.seconds < rsec) return 'win' as const;
    if (summary.seconds > rsec) return 'loss' as const;
    return 'tie' as const;
  }, [summary]);

  return (
    <section id="play" className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-6 sm:pt-10 pb-6">
      {/* Hero Intro */}
      <div className="no-print mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#1E40AF] mb-2">{t.hero.kicker}</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-900 leading-[1.12] text-balance">
            {t.hero.title}
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
            {t.hero.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {phase === 'SETUP' && !activeRival && (
            <button
              type="button"
              onClick={() => startRound(null)}
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-[#1E40AF] text-white text-sm font-semibold hover:bg-blue-900 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E40AF]"
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              <span>{t.hero.quickStartCta}</span>
            </button>
          )}
          <span className="text-xs text-slate-500 whitespace-nowrap">{t.hero.howChallengeWorks}</span>
        </div>
      </div>

      {/* Incoming Rival Challenge Banner */}
      {activeRival && phase === 'SETUP' && (
        <div className="no-print mb-6 rounded-2xl bg-amber-50 border border-amber-300 p-5 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 text-amber-800 font-display font-bold text-lg">
                <Swords className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>
                  {t.rivalBanner.title}: {activeRival.n || t.rivalBanner.rivalNameFallback}
                </span>
              </div>
              <p className="mt-1 text-sm text-amber-900/80">{t.rivalBanner.subtitle}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-800">
                <span>
                  {t.setup.modes[activeRival.m]} · {activeRival.d === 'challenge' ? t.setup.challenge : t.setup.standard} ·{' '}
                  <strong className="tabular-nums">{activeRival.l}</strong> {t.setup.challengesUnit}
                </span>
                {typeof activeRival.p === 'number' && (
                  <span className="tabular-nums">
                    {t.rivalBanner.targetScore}: <strong>{activeRival.p}</strong>
                  </span>
                )}
                {typeof activeRival.c === 'number' && typeof activeRival.t === 'number' && (
                  <span className="tabular-nums">
                    {t.rivalBanner.targetAccuracy}: <strong>{activeRival.c}/{activeRival.t}</strong>
                  </span>
                )}
                {typeof activeRival.sec === 'number' && (
                  <span className="tabular-nums">
                    {t.rivalBanner.targetTime}: <strong>{activeRival.sec}s</strong>
                  </span>
                )}
                {typeof activeRival.st === 'number' && (
                  <span className="tabular-nums">
                    {t.rivalBanner.targetStreak}: <strong>{activeRival.st}</strong>
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => startRound(activeRival)}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#D97706] text-white text-sm font-semibold hover:bg-amber-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>{t.rivalBanner.acceptChallenge}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveRival(null);
                  setActiveSeed(generateNewSeed());
                  onDismissRival();
                }}
                className="px-4 py-2.5 min-h-[44px] rounded-xl bg-white border border-amber-300 text-slate-800 text-sm font-medium hover:bg-amber-100/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {t.rivalBanner.dismissChallenge}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SETUP PHASE */}
      {phase === 'SETUP' && (
        <div id="modes" className="no-print bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
            <h2 className="font-display text-xl font-bold text-slate-900">{t.setup.title}</h2>
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex items-center gap-2 px-3 py-1.5 min-h-[40px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-slate-700 hover:border-slate-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-[#1E40AF]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" aria-hidden="true" />
              )}
              <span>{soundEnabled ? t.setup.soundOn : t.setup.soundOff}</span>
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left column: Mode Selection */}
            <div className="lg:col-span-7 space-y-4">
              <label className="block text-sm font-semibold text-slate-800">{t.setup.modeLabel}</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(['mixed', 'mental', 'logic', 'puzzle'] as GameMode[]).map((m) => {
                  const active = mode === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMode(m)}
                      className={`text-start p-4 rounded-xl border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#EFF6FF] border-[#1E40AF] text-slate-900'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className={`font-display text-sm font-bold ${active ? 'text-[#1E40AF]' : 'text-slate-900'}`}>
                        {t.setup.modes[m]}
                      </div>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">{t.setup.modeDescriptions[m]}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right column: Difficulty, Length, Name & Actions */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5">
              <div className="space-y-5">
                <div>
                  <span className="block text-sm font-semibold text-slate-800 mb-2">{t.setup.difficultyLabel}</span>
                  <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl">
                    {(['standard', 'challenge'] as Difficulty[]).map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDifficulty(d)}
                        className={`py-2 px-3 min-h-[40px] text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                          difficulty === d
                            ? 'bg-white text-[#1E40AF] shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {d === 'standard' ? t.setup.standard : t.setup.challenge}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-slate-800 mb-2">{t.setup.lengthLabel}</span>
                  <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl">
                    {([6, 8, 10] as RoundLength[]).map((len) => (
                      <button
                        key={len}
                        type="button"
                        onClick={() => setLength(len)}
                        className={`py-2 px-2 min-h-[40px] text-xs font-semibold rounded-lg tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                          length === len
                            ? 'bg-white text-[#1E40AF] shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {len} {t.setup.challengesUnit}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="lmc-player-name" className="block text-sm font-semibold text-slate-800 mb-2">
                    {t.setup.nicknameLabel}
                  </label>
                  <input
                    id="lmc-player-name"
                    type="text"
                    maxLength={24}
                    value={playerName}
                    onChange={(e) => onChangePlayerName(e.target.value)}
                    placeholder={t.setup.nicknamePlaceholder}
                    className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
                  />
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => startRound(activeRival)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#1E40AF] text-white text-sm font-semibold hover:bg-blue-900 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>{activeRival ? t.rivalBanner.acceptChallenge : t.setup.startRound}</span>
                </button>

                <button
                  type="button"
                  onClick={() => copyWithFeedback('fresh', freshShareUrl)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-slate-700 text-xs font-semibold hover:border-slate-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copiedId === 'fresh' ? t.setup.linkCopied : t.setup.copyFreshLink}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PLAYING PHASE */}
      {phase === 'PLAYING' && currentItem && (
        <div className="no-print bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-8">
          {/* Clean Tabular HUD */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
            <div className="flex items-center gap-3 text-sm">
              <span className="font-display font-bold text-slate-900 tabular-nums">
                {t.hud.questionOf} {currentIdx + 1}/{items.length}
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-medium text-[#1E40AF]">{t.hud.categories[currentItem.category]}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-500">{diffLabel}</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm tabular-nums">
              <div>
                <span className="text-slate-500 me-1.5">{t.hud.score}:</span>
                <strong className="font-display text-slate-900">{score}</strong>
              </div>
              <div>
                <span className="text-slate-500 me-1.5">{t.hud.correct}:</span>
                <strong className="text-[#059669]">{correctCount}</strong>
                <span className="text-slate-300 mx-1">/</span>
                <span className="text-red-600 font-semibold">{wrongCount}</span>
              </div>
              <div>
                <span className="text-slate-500 me-1.5">{t.hud.streak}:</span>
                <strong className={streak > 0 ? 'text-[#D97706]' : 'text-slate-700'}>{streak}</strong>
              </div>
              <div>
                <span className="text-slate-500 me-1.5">{t.hud.seconds}:</span>
                <strong className="text-slate-900">{seconds}s</strong>
              </div>
              {activeRival && typeof activeRival.p === 'number' && (
                <div className="text-amber-800 font-semibold">
                  {t.hud.rivalTarget}: {activeRival.p} · {activeRival.sec ?? '?'}s
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 space-y-6">
            {/* Static SVG Schematic */}
            <LogicMathSvg
              spec={currentItem.svg}
              title={t.play.svgTitle}
              currentStep={currentIdx}
              totalSteps={items.length}
              streak={streak}
              resultsHistory={resultsHistory}
            />

            {/* Question Prompt + Optional Hint */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug max-w-3xl">
                  {currentItem.prompt}
                </h2>
                <button
                  type="button"
                  onClick={handleRevealHint}
                  disabled={hintOpen || selectedOption !== null}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-amber-300 bg-amber-50 text-amber-800 text-xs font-semibold hover:bg-amber-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {t.play.useHint} ({t.play.hintCostLabel}: −{hintCost})
                  </span>
                </button>
              </div>

              {hintOpen && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-950">
                  <strong className="font-semibold me-1.5">{t.play.hintRevealed}:</strong>
                  <span>{currentItem.hint}</span>
                </div>
              )}
            </div>

            {/* Optional Direct Numeric Entry for Mental Math / Numeric Puzzles */}
            {currentItem.numericAnswer !== undefined && selectedOption === null && (
              <form onSubmit={handleNumericSubmit} className="flex flex-wrap items-center gap-2.5">
                <input
                  type="number"
                  inputMode="numeric"
                  value={numericInput}
                  onChange={(e) => setNumericInput(e.target.value)}
                  placeholder={t.play.numericPlaceholder}
                  aria-label={t.play.numericPlaceholder}
                  className="w-44 px-3.5 py-2.5 min-h-[44px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm font-semibold tabular-nums text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 min-h-[44px] rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t.play.submitNumber}
                </button>
                <span className="text-xs text-slate-500 ms-1">{t.play.orPickOption}</span>
              </form>
            )}

            {/* 4 Quick Answer Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentItem.options.map((option, idx) => {
                const answered = selectedOption !== null;
                const isSelected = selectedOption === idx;
                const isCorrectOpt = idx === currentItem.correctIndex;

                let btnStyle =
                  'bg-[#F8FAFC] border-[#E2E8F0] text-slate-900 hover:border-[#1E40AF] hover:bg-[#EFF6FF]';
                if (answered) {
                  if (isCorrectOpt) {
                    btnStyle = 'bg-emerald-50 border-[#059669] text-emerald-950';
                  } else if (isSelected) {
                    btnStyle = 'bg-red-50 border-red-600 text-red-950';
                  } else {
                    btnStyle = 'bg-[#F8FAFC] border-[#E2E8F0] text-slate-400';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={answered}
                    onClick={() => submitAnswer(idx)}
                    className={`flex items-center justify-between gap-3 px-4 py-3.5 min-h-[52px] rounded-xl border text-start transition-colors cursor-pointer disabled:cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] ${btnStyle}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-white border border-[#E2E8F0] text-xs font-bold text-slate-500 tabular-nums shrink-0">
                        {idx + 1}
                      </span>
                      <span className="font-semibold text-sm sm:text-base tabular-nums truncate">{option}</span>
                    </div>
                    {answered && isCorrectOpt && (
                      <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" aria-hidden="true" />
                    )}
                    {answered && isSelected && !isCorrectOpt && (
                      <XCircle className="w-5 h-5 text-red-600 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Immediate Feedback + Explanation */}
            {selectedOption !== null && (
              <div
                className={`rounded-xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  selectedOption === currentItem.correctIndex
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-red-50 border-red-200 text-red-950'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-display font-bold text-sm">
                    {selectedOption === currentItem.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                        <span>{t.play.correctFeedback}</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-red-600" aria-hidden="true" />
                        <span>
                          {t.play.wrongFeedback} {t.play.correctAnswerWas}:{' '}
                          <strong className="tabular-nums">{currentItem.options[currentItem.correctIndex]}</strong>
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed opacity-90">{currentItem.explanation}</p>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[#1E40AF] text-white text-sm font-semibold hover:bg-blue-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {currentIdx + 1 < items.length ? t.play.nextChallenge : t.play.finishRound}
                </button>
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
              <span>{t.play.keyboardTip}</span>
              <button
                type="button"
                onClick={() => setPhase('SETUP')}
                className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 font-medium cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.play.abortRound}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUMMARY PHASE (also cleanly printable!) */}
      {phase === 'SUMMARY' && summary && (
        <div className="print-card bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
            <div>
              <p className="text-xs font-medium text-slate-500 mb-1">
                {modeLabel} · {diffLabel} · <span className="tabular-nums">{summary.length}</span> {t.setup.challengesUnit}
              </p>
              <h2 className="font-display text-2xl font-extrabold text-slate-900">{t.summary.title}</h2>
              <p className="text-sm text-slate-600 mt-0.5">{t.summary.subtitle}</p>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-slate-700 hover:border-slate-300 cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.summary.printSummary}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveRival(null);
                  setPhase('SETUP');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.summary.playNewRound}</span>
              </button>
            </div>
          </div>

          {/* Key Score Metrics (tabular-nums) */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="text-xs text-slate-500">{t.summary.pointsLabel}</div>
              <div className="mt-1 font-display text-2xl font-extrabold text-[#1E40AF] tabular-nums">{summary.score}</div>
            </div>
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="text-xs text-slate-500">{t.summary.accuracyLabel}</div>
              <div className="mt-1 font-display text-2xl font-extrabold text-[#059669] tabular-nums">
                {summary.correct}/{summary.length}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="text-xs text-slate-500">{t.summary.timeLabel}</div>
              <div className="mt-1 font-display text-2xl font-extrabold text-slate-900 tabular-nums">{summary.seconds}s</div>
            </div>
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="text-xs text-slate-500">{t.summary.bestStreakLabel}</div>
              <div className="mt-1 font-display text-2xl font-extrabold text-[#D97706] tabular-nums">
                {summary.bestStreak}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="text-xs text-slate-500">{t.summary.hintsLabel}</div>
              <div className="mt-1 font-display text-2xl font-extrabold text-slate-700 tabular-nums">
                {summary.hintsUsed}
              </div>
            </div>
          </div>

          {/* Head-to-Head Rival Comparison */}
          {summary.rival && typeof summary.rival.p === 'number' && rivalOutcome && (
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-slate-900">{t.summary.comparisonTitle}</h3>
                <span
                  className={`inline-flex items-center gap-1.5 text-sm font-bold ${
                    rivalOutcome === 'win'
                      ? 'text-[#059669]'
                      : rivalOutcome === 'tie'
                        ? 'text-[#D97706]'
                        : 'text-slate-700'
                  }`}
                >
                  {rivalOutcome === 'win' && <CheckCircle2 className="w-4 h-4" aria-hidden="true" />}
                  {rivalOutcome === 'tie' && <HelpCircle className="w-4 h-4" aria-hidden="true" />}
                  {rivalOutcome === 'loss' && <Swords className="w-4 h-4" aria-hidden="true" />}
                  <span>
                    {rivalOutcome === 'win'
                      ? t.summary.outcomeWin
                      : rivalOutcome === 'tie'
                        ? t.summary.outcomeTie
                        : t.summary.outcomeLoss}
                  </span>
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-start border-collapse">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] text-xs text-slate-500">
                      <th className="py-2 pe-4 font-semibold text-start">&nbsp;</th>
                      <th className="py-2 px-3 font-semibold text-end tabular-nums">{t.summary.pointsLabel}</th>
                      <th className="py-2 px-3 font-semibold text-end tabular-nums">{t.summary.accuracyLabel}</th>
                      <th className="py-2 px-3 font-semibold text-end tabular-nums">{t.summary.bestStreakLabel}</th>
                      <th className="py-2 ps-3 font-semibold text-end tabular-nums">{t.summary.timeLabel}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    <tr className="font-semibold text-slate-900">
                      <td className="py-2.5 pe-4">{summary.playerName || t.summary.youLabel}</td>
                      <td className="py-2.5 px-3 text-end tabular-nums text-[#1E40AF]">{summary.score}</td>
                      <td className="py-2.5 px-3 text-end tabular-nums">
                        {summary.correct}/{summary.length}
                      </td>
                      <td className="py-2.5 px-3 text-end tabular-nums">{summary.bestStreak}</td>
                      <td className="py-2.5 ps-3 text-end tabular-nums">{summary.seconds}s</td>
                    </tr>
                    <tr className="text-slate-600">
                      <td className="py-2.5 pe-4">{summary.rival.n || t.summary.rivalLabel}</td>
                      <td className="py-2.5 px-3 text-end tabular-nums">{summary.rival.p}</td>
                      <td className="py-2.5 px-3 text-end tabular-nums">
                        {summary.rival.c ?? '?'}/{summary.rival.t ?? summary.length}
                      </td>
                      <td className="py-2.5 px-3 text-end tabular-nums">{summary.rival.st ?? '?'}</td>
                      <td className="py-2.5 ps-3 text-end tabular-nums">{summary.rival.sec ?? '?'}s</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* WhatsApp Share, Copy Challenge Link & Rematch Controls */}
          <div className="no-print flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl(summaryWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-[#059669] text-white text-sm font-semibold hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{t.summary.shareWhatsApp}</span>
            </a>

            <button
              type="button"
              onClick={() => copyWithFeedback('summary-link', summaryShareUrl)}
              className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-slate-800 text-sm font-semibold hover:border-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Copy className="w-4 h-4 text-[#1E40AF]" aria-hidden="true" />
              <span>{copiedId === 'summary-link' ? t.setup.linkCopied : t.summary.copyChallengeLink}</span>
            </button>

            {summary.rival && (
              <>
                <a
                  href={buildWhatsAppUrl(rematchWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-[#D97706] text-white text-sm font-semibold hover:bg-amber-700 transition-colors whitespace-nowrap shrink-0"
                >
                  <Swords className="w-4 h-4" aria-hidden="true" />
                  <span>{t.summary.sendRematchWhatsApp}</span>
                </a>

                <button
                  type="button"
                  onClick={() => copyWithFeedback('rematch-link', rematchShareUrl)}
                  className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] rounded-xl border border-amber-300 bg-amber-50 text-amber-900 text-sm font-semibold hover:bg-amber-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>{copiedId === 'rematch-link' ? t.setup.linkCopied : t.summary.copyRematchLink}</span>
                </button>
              </>
            )}
          </div>

          {/* Challenge Breakdown */}
          <div className="pt-4 border-t border-[#E2E8F0]">
            <h3 className="font-display text-base font-bold text-slate-900 mb-4">{t.summary.breakdownTitle}</h3>
            <ol className="divide-y divide-[#E2E8F0]">
              {summary.records.map((rec, i) => (
                <li key={rec.itemId} className="py-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="text-xs text-slate-500">
                      <span className="tabular-nums font-semibold">#{i + 1}</span> · {t.hud.categories[rec.category]}
                    </div>
                    <p className="text-sm font-medium text-slate-900">{rec.prompt}</p>
                    <p className="text-xs text-slate-600">{rec.explanation}</p>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-semibold shrink-0 tabular-nums">
                    <span className={rec.isCorrect ? 'text-[#059669]' : 'text-red-600'}>
                      {rec.chosenOption}
                      {!rec.isCorrect && ` → ${rec.correctOption}`}
                    </span>
                    <span className="text-slate-700">+{rec.pointsEarned}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </section>
  );
}
