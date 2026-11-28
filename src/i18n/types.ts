import type { SeoPayload } from '../config/seo';

export interface GuideArticle {
  title: string;
  body: string;
}

export interface TranslationBundle {
  seo: SeoPayload;
  nav: {
    play: string;
    modes: string;
    records: string;
    guide: string;
    languageLabel: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    quickStartCta: string;
    howChallengeWorks: string;
  };
  setup: {
    title: string;
    modeLabel: string;
    modes: {
      mixed: string;
      mental: string;
      logic: string;
      puzzle: string;
    };
    modeDescriptions: {
      mixed: string;
      mental: string;
      logic: string;
      puzzle: string;
    };
    difficultyLabel: string;
    standard: string;
    challenge: string;
    lengthLabel: string;
    challengesUnit: string;
    nicknameLabel: string;
    nicknamePlaceholder: string;
    startRound: string;
    soundOn: string;
    soundOff: string;
    copyFreshLink: string;
    linkCopied: string;
  };
  rivalBanner: {
    title: string;
    subtitle: string;
    rivalNameFallback: string;
    targetScore: string;
    targetAccuracy: string;
    targetTime: string;
    targetStreak: string;
    acceptChallenge: string;
    dismissChallenge: string;
  };
  hud: {
    questionOf: string;
    score: string;
    correct: string;
    wrong: string;
    streak: string;
    seconds: string;
    rivalTarget: string;
    categories: {
      mental: string;
      logic: string;
      puzzle: string;
    };
  };
  play: {
    svgTitle: string;
    useHint: string;
    hintCostLabel: string;
    hintRevealed: string;
    numericPlaceholder: string;
    submitNumber: string;
    orPickOption: string;
    correctFeedback: string;
    wrongFeedback: string;
    correctAnswerWas: string;
    nextChallenge: string;
    finishRound: string;
    abortRound: string;
    keyboardTip: string;
  };
  summary: {
    title: string;
    subtitle: string;
    pointsLabel: string;
    accuracyLabel: string;
    timeLabel: string;
    bestStreakLabel: string;
    hintsLabel: string;
    comparisonTitle: string;
    youLabel: string;
    rivalLabel: string;
    outcomeWin: string;
    outcomeTie: string;
    outcomeLoss: string;
    shareWhatsApp: string;
    copyChallengeLink: string;
    sendRematchWhatsApp: string;
    copyRematchLink: string;
    playNewRound: string;
    printSummary: string;
    breakdownTitle: string;
    whatsAppTemplate: string;
    whatsAppRematchTemplate: string;
    freshChallengeTemplate: string;
  };
  records: {
    title: string;
    subtitle: string;
    bestScore: string;
    bestStreak: string;
    roundsPlayed: string;
    accuracyRate: string;
    historyTitle: string;
    emptyHistory: string;
    notesTitle: string;
    notesPlaceholder: string;
    exportJson: string;
    importJson: string;
    importSuccess: string;
    importError: string;
    printSheet: string;
    clearData: string;
    confirmClear: string;
    cancelClear: string;
    vsRival: string;
  };
  affiliate: {
    title: string;
    subtitle: string;
    approxPricePrefix: string;
    viewOnAmazon: string;
    disclosure: string;
  };
  ads: {
    label: string;
  };
  guide: {
    title: string;
    intro: string;
    articles: GuideArticle[];
    faqTitle: string;
    localNotice: string;
  };
  footer: {
    brandNote: string;
    canonicalNotice: string;
  };
}
