import type { HistoryEntry, StoredStats } from '../types/game';

const STORAGE_KEY = 'logicmathcue_storage_v1';

export const DEFAULT_STATS: StoredStats = {
  playerName: '',
  bestScore: 0,
  bestStreak: 0,
  totalPlayed: 0,
  totalCorrect: 0,
  totalQuestions: 0,
  soundEnabled: true,
  notes: '',
  history: [],
};

export function loadStoredStats(): StoredStats {
  if (typeof window === 'undefined') return DEFAULT_STATS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATS;
    const parsed = JSON.parse(raw) as Partial<StoredStats>;
    return {
      playerName: typeof parsed.playerName === 'string' ? parsed.playerName.slice(0, 24) : '',
      bestScore: typeof parsed.bestScore === 'number' && parsed.bestScore >= 0 ? parsed.bestScore : 0,
      bestStreak: typeof parsed.bestStreak === 'number' && parsed.bestStreak >= 0 ? parsed.bestStreak : 0,
      totalPlayed: typeof parsed.totalPlayed === 'number' && parsed.totalPlayed >= 0 ? parsed.totalPlayed : 0,
      totalCorrect: typeof parsed.totalCorrect === 'number' && parsed.totalCorrect >= 0 ? parsed.totalCorrect : 0,
      totalQuestions: typeof parsed.totalQuestions === 'number' && parsed.totalQuestions >= 0 ? parsed.totalQuestions : 0,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      notes: typeof parsed.notes === 'string' ? parsed.notes.slice(0, 5000) : '',
      history: Array.isArray(parsed.history) ? sanitizeHistory(parsed.history) : [],
    };
  } catch {
    return DEFAULT_STATS;
  }
}

function sanitizeHistory(items: unknown[]): HistoryEntry[] {
  const result: HistoryEntry[] = [];
  for (const item of items.slice(0, 40)) {
    if (!item || typeof item !== 'object') continue;
    const h = item as Partial<HistoryEntry>;
    if (
      typeof h.id === 'string' &&
      typeof h.seed === 'number' &&
      typeof h.score === 'number' &&
      typeof h.correct === 'number' &&
      typeof h.seconds === 'number' &&
      typeof h.completedAt === 'string'
    ) {
      result.push({
        id: h.id,
        seed: h.seed,
        mode: h.mode === 'mental' || h.mode === 'logic' || h.mode === 'puzzle' ? h.mode : 'mixed',
        difficulty: h.difficulty === 'challenge' ? 'challenge' : 'standard',
        length: h.length === 6 || h.length === 10 ? h.length : 8,
        score: Math.max(0, Math.round(h.score)),
        correct: Math.max(0, Math.round(h.correct)),
        seconds: Math.max(1, Math.round(h.seconds)),
        bestStreak: typeof h.bestStreak === 'number' ? Math.max(0, Math.round(h.bestStreak)) : 0,
        rivalScore: typeof h.rivalScore === 'number' ? Math.max(0, Math.round(h.rivalScore)) : undefined,
        completedAt: h.completedAt,
      });
    }
  }
  return result;
}

export function saveStoredStats(stats: StoredStats): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore quota errors
  }
}

export function exportStatsAsJson(stats: StoredStats): void {
  const payload = {
    app: 'LogicMathCue',
    version: 1,
    exportedAt: new Date().toISOString(),
    data: stats,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const datePart = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `logicmathcue-records-${datePart}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function parseImportedStatsJson(rawText: string): StoredStats | null {
  try {
    const parsed = JSON.parse(rawText) as { app?: string; data?: Partial<StoredStats> } & Partial<StoredStats>;
    const source = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
    if (
      typeof source.bestScore !== 'number' &&
      typeof source.totalPlayed !== 'number' &&
      !Array.isArray(source.history) &&
      typeof source.notes !== 'string'
    ) {
      return null;
    }
    return {
      playerName: typeof source.playerName === 'string' ? source.playerName.slice(0, 24) : '',
      bestScore: typeof source.bestScore === 'number' && source.bestScore >= 0 ? Math.round(source.bestScore) : 0,
      bestStreak: typeof source.bestStreak === 'number' && source.bestStreak >= 0 ? Math.round(source.bestStreak) : 0,
      totalPlayed: typeof source.totalPlayed === 'number' && source.totalPlayed >= 0 ? Math.round(source.totalPlayed) : 0,
      totalCorrect: typeof source.totalCorrect === 'number' && source.totalCorrect >= 0 ? Math.round(source.totalCorrect) : 0,
      totalQuestions: typeof source.totalQuestions === 'number' && source.totalQuestions >= 0 ? Math.round(source.totalQuestions) : 0,
      soundEnabled: typeof source.soundEnabled === 'boolean' ? source.soundEnabled : true,
      notes: typeof source.notes === 'string' ? source.notes.slice(0, 5000) : '',
      history: Array.isArray(source.history) ? sanitizeHistory(source.history) : [],
    };
  } catch {
    return null;
  }
}
