export type LangCode =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ar'
  | 'hi'
  | 'ru'
  | 'zh'
  | 'ja';

export type GameMode = 'mixed' | 'mental' | 'logic' | 'puzzle';
export type Difficulty = 'standard' | 'challenge';
export type RoundLength = 6 | 8 | 10;
export type ChallengeCategory = 'mental' | 'logic' | 'puzzle';
export type PageRoute = 'home' | 'about' | 'privacy' | 'cookies' | 'legal' | 'contact';

export type SvgDiagramSpec =
  | {
      kind: 'pipeline';
      start: string;
      steps: string[];
      resultLabel: string;
    }
  | {
      kind: 'equation_balance';
      leftTerms: string[];
      rightValue: string;
      operator: string;
    }
  | {
      kind: 'proportion_bars';
      topLabel: string;
      topValue: string;
      bottomLabel: string;
      bottomValue: string;
      ratioPercent: number;
    }
  | {
      kind: 'area_model';
      widthA: string;
      widthB: string;
      heightLabel: string;
      subLabel: string;
    }
  | {
      kind: 'sequence_nodes';
      nodes: string[];
      ruleHint?: string;
    }
  | {
      kind: 'symbol_balance';
      row1: string;
      row2: string;
      target: string;
    }
  | {
      kind: 'number_matrix';
      rows: string[][];
    }
  | {
      kind: 'order_track';
      slots: number;
      clueLabel: string;
    }
  | {
      kind: 'venn_sets';
      labelA: string;
      labelB: string;
      countA: string;
      countB: string;
      overlap: string;
    }
  | {
      kind: 'balance_scale';
      leftPan: string;
      rightPan: string;
      status: string;
    }
  | {
      kind: 'geometry_shape';
      shape: 'polygon' | 'clock' | 'grid';
      labels: string[];
      centerText: string;
    };

export interface GeneratedChallengeItem {
  id: string;
  index: number;
  category: ChallengeCategory;
  prompt: string;
  options: string[];
  correctIndex: number;
  numericAnswer?: number;
  hint: string;
  explanation: string;
  svg: SvgDiagramSpec;
}

export interface ChallengePayload {
  v: 1;
  s: number;
  m: GameMode;
  d: Difficulty;
  l: RoundLength;
  p?: number;
  c?: number;
  t?: number;
  sec?: number;
  st?: number;
  n?: string;
}

export interface RoundAnswerRecord {
  itemId: string;
  category: ChallengeCategory;
  prompt: string;
  chosenOption: string;
  correctOption: string;
  isCorrect: boolean;
  usedHint: boolean;
  pointsEarned: number;
  explanation: string;
}

export interface RoundSummaryData {
  seed: number;
  mode: GameMode;
  difficulty: Difficulty;
  length: RoundLength;
  score: number;
  correct: number;
  wrong: number;
  bestStreak: number;
  seconds: number;
  hintsUsed: number;
  records: RoundAnswerRecord[];
  rival?: ChallengePayload | null;
  playerName?: string;
  completedAt: string;
}

export interface HistoryEntry {
  id: string;
  seed: number;
  mode: GameMode;
  difficulty: Difficulty;
  length: RoundLength;
  score: number;
  correct: number;
  seconds: number;
  bestStreak: number;
  rivalScore?: number;
  completedAt: string;
}

export interface StoredStats {
  playerName: string;
  bestScore: number;
  bestStreak: number;
  totalPlayed: number;
  totalCorrect: number;
  totalQuestions: number;
  soundEnabled: boolean;
  notes: string;
  history: HistoryEntry[];
}
