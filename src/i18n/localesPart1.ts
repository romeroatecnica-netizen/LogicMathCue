import type { TranslationBundle } from './types';

export const LOCALES_PART_1: Record<'en' | 'es' | 'fr' | 'de' | 'pt', TranslationBundle> = {
  en: {
    seo: {
      title: 'LogicMathCue — Mental Math, Logic Riddles & Math Puzzle Challenge',
      description:
        'Play fast mental math, logic riddles, and math puzzle rounds. Beat streaks and seconds, share a deterministic challenge link on WhatsApp, compare scores, and send a rematch.',
      ogTitle: 'LogicMathCue — Mental Math, Logic Riddles & Math Puzzle Challenge',
      ogDescription:
        'Challenge friends on WhatsApp with identical mental math, logic riddle, and math puzzle rounds. Compare points, accuracy, and seconds with instant rematch.',
      howToName: 'How to play and send a WhatsApp mental math and logic challenge',
      howToSteps: [
        {
          name: 'Choose mode, difficulty, and round length',
          text: 'Select Mixed All, Mental Math, Logic Riddles, or Math Puzzles in Standard or Challenge difficulty for 6, 8, or 10 challenges.',
        },
        {
          name: 'Solve with visual SVG cues and build a streak',
          text: 'Inspect the LogicMathSvg schematic, optionally reveal a hint, and chain accurate answers while the tabular timer runs.',
        },
        {
          name: 'Share via WhatsApp and compare scores',
          text: 'Send the URL-encoded challenge link on WhatsApp so your friend plays the exact same round, compares points and seconds, and returns a rematch.',
        },
      ],
      faqItems: [
        {
          question: 'How does the WhatsApp challenge link let my friend play the exact same round?',
          answer:
            'LogicMathCue encodes the deterministic seed, mode, difficulty, length, and your final score, accuracy, and seconds directly inside the ?c= URL parameter—no server or account required.',
        },
        {
          question: 'How are streaks, hints, and ties against a rival calculated?',
          answer:
            'Standard answers award 100 base points (150 in Challenge) plus +25 bonus points per chained streak step. Using a hint deducts a transparent fee (−30 or −45 pts), and identical scores are broken by fastest elapsed seconds.',
        },
        {
          question: 'Can I save my scores, export JSON backups, and print worksheets?',
          answer:
            'Yes. Best scores, streaks, round history, and personal scratchpad notes are saved in browser localStorage with one-click JSON export/import and clean @media print sheets.',
        },
        {
          question: 'Does LogicMathCue use any external API or paid AI calls?',
          answer:
            'No. All mental math generators, logic riddles, math puzzles, SVG diagrams, and challenge links run 100% locally and deterministically in your browser.',
        },
      ],
    },
    nav: {
      play: 'Play Challenge',
      modes: 'Modes',
      records: 'Records & Notes',
      guide: 'Strategy & FAQ',
      languageLabel: 'Language',
    },
    hero: {
      kicker: 'Deterministic Brain Teaser Arena · URL & WhatsApp Rematch',
      title: 'Mental Math, Logic Riddles & Math Puzzle Challenge',
      subtitle:
        'Train fast arithmetic, deductive reasoning, and number patterns with crisp SVG cues. Beat streaks and seconds, share the exact same round via WhatsApp or link, and challenge friends to a rematch.',
      quickStartCta: 'Start Instant Round',
      howChallengeWorks: 'Seeded in the URL · Zero sign-up',
    },
    setup: {
      title: 'Configure Your Round',
      modeLabel: 'Challenge Mode',
      modes: {
        mixed: 'Mixed All',
        mental: 'Mental Math',
        logic: 'Logic Riddles',
        puzzle: 'Math Puzzles',
      },
      modeDescriptions: {
        mixed: 'Balanced rotation of mental math, logic riddles, and number puzzles.',
        mental: 'Rapid percentages, chain operations, ratios, and decomposition shortcuts.',
        logic: 'Deductive ordering, truth-tellers, balance scales, and set logic.',
        puzzle: 'Second-order sequences, symbol equations, 3×3 matrices, and geometry.',
      },
      difficultyLabel: 'Difficulty',
      standard: 'Standard',
      challenge: 'Challenge',
      lengthLabel: 'Round Length',
      challengesUnit: 'challenges',
      nicknameLabel: 'Challenger Name (optional)',
      nicknamePlaceholder: 'e.g. Alex',
      startRound: 'Start Round',
      soundOn: 'Sound On',
      soundOff: 'Sound Off',
      copyFreshLink: 'Copy Shareable Round Link',
      linkCopied: 'Challenge Link Copied',
    },
    rivalBanner: {
      title: 'Incoming Rival Challenge',
      subtitle: 'Play the exact same seeded questions and beat this benchmark:',
      rivalNameFallback: 'Challenger',
      targetScore: 'Points to beat',
      targetAccuracy: 'Accuracy',
      targetTime: 'Time',
      targetStreak: 'Best streak',
      acceptChallenge: 'Accept & Play Same Round',
      dismissChallenge: 'Play Solo Instead',
    },
    hud: {
      questionOf: 'Challenge',
      score: 'Points',
      correct: 'Correct',
      wrong: 'Wrong',
      streak: 'Streak',
      seconds: 'Seconds',
      rivalTarget: 'Rival target',
      categories: {
        mental: 'Mental Math',
        logic: 'Logic Riddle',
        puzzle: 'Math Puzzle',
      },
    },
    play: {
      svgTitle: 'Visual Pattern & Relation Cue',
      useHint: 'Reveal Hint',
      hintCostLabel: 'Cost',
      hintRevealed: 'Hint',
      numericPlaceholder: 'Type number…',
      submitNumber: 'Check',
      orPickOption: 'Choose an answer (keys 1–4):',
      correctFeedback: 'Spot on!',
      wrongFeedback: 'Not quite.',
      correctAnswerWas: 'Correct answer',
      nextChallenge: 'Next Challenge',
      finishRound: 'View Results & Share',
      abortRound: 'Restart / Setup',
      keyboardTip: 'Tip: press keys 1–4 to answer, Enter to continue.',
    },
    summary: {
      title: 'Round Complete',
      subtitle: 'Same-round deterministic challenge ready to share',
      pointsLabel: 'Total Points',
      accuracyLabel: 'Accuracy',
      timeLabel: 'Elapsed Time',
      bestStreakLabel: 'Best Streak',
      hintsLabel: 'Hints Used',
      comparisonTitle: 'Head-to-Head Comparison',
      youLabel: 'You',
      rivalLabel: 'Rival',
      outcomeWin: 'Victory — You beat the challenger!',
      outcomeTie: 'Exact Tie — Photo finish!',
      outcomeLoss: 'Challenger stays ahead — Ready for a rematch?',
      shareWhatsApp: 'Challenge on WhatsApp',
      copyChallengeLink: 'Copy Challenge Link',
      sendRematchWhatsApp: 'Send Rematch on WhatsApp',
      copyRematchLink: 'Copy Rematch Link',
      playNewRound: 'Play New Round',
      printSummary: 'Print Summary',
      breakdownTitle: 'Challenge Breakdown & Explanations',
      whatsAppTemplate:
        'LogicMathCue Challenge! I scored {score} pts ({correct}/{total} correct, {streak} streak) in {seconds}s on {mode} ({difficulty}). Beat my score on the exact same round: {url}',
      whatsAppRematchTemplate:
        'LogicMathCue Rematch! I played your round and scored {score} pts ({correct}/{total}) in {seconds}s. Now beat my new rematch round: {url}',
      freshChallengeTemplate:
        'Can you beat this LogicMathCue {mode} ({difficulty}, {total} challenges) round? Play the exact same questions here: {url}',
    },
    records: {
      title: 'Local Records, History & Notes',
      subtitle: 'Saved 100% locally in your browser with JSON backup and clean print support',
      bestScore: 'Best Score',
      bestStreak: 'Max Streak',
      roundsPlayed: 'Rounds Played',
      accuracyRate: 'Overall Accuracy',
      historyTitle: 'Recent Rounds',
      emptyHistory: 'Complete a round to record your score, accuracy, and elapsed seconds.',
      notesTitle: 'Mental Math & Strategy Scratchpad',
      notesPlaceholder: 'Write down arithmetic shortcuts, sequence rules, or rival scores to remember…',
      exportJson: 'Export JSON',
      importJson: 'Import JSON',
      importSuccess: 'JSON backup imported successfully.',
      importError: 'Invalid JSON backup file. No changes made.',
      printSheet: 'Print Sheet',
      clearData: 'Reset Local Data',
      confirmClear: 'Confirm Reset',
      cancelClear: 'Cancel',
      vsRival: 'vs Rival',
    },
    affiliate: {
      title: 'Recommended Logic, Math & Focus Gear',
      subtitle: 'Top-rated physical puzzles, timers, and brain-teaser books on Amazon.es',
      approxPricePrefix: 'Approx.',
      viewOnAmazon: 'View on Amazon.es',
      disclosure:
        'Affiliate disclosure: As an Amazon Associate (bastelar-21), LogicMathCue earns from qualifying purchases at no extra cost to you.',
    },
    ads: {
      label: 'Sponsored',
    },
    guide: {
      title: 'How to Master Mental Math, Logic Riddles & WhatsApp Challenges',
      intro:
        'Consistent short sprints build calculation speed, working memory, and deductive clarity faster than passive reading.',
      articles: [
        {
          title: '1. Train Mental Math Without Relying on a Calculator',
          body: 'Decompose multi-digit products into tens and ones (e.g., 14 × 26 = 14 × 20 + 14 × 6), anchor percentages around 10% and 5% building blocks, and spot algebraic shortcuts such as difference of squares (a² − b² = (a − b)(a + b)).',
        },
        {
          title: '2. A Systematic Method for Logic Riddles & Sequences',
          body: 'Before jumping to options, read the static LogicMathSvg schematic: translate ordering clues onto a track, pair contradicting statements in truth-teller riddles, and inspect first- and second-order differences in number sequences.',
        },
        {
          title: '3. How WhatsApp Link Challenges Work Without a Server',
          body: 'Every round uses a deterministic seed encoded right inside the ?c= link alongside your points, accuracy, and elapsed seconds. When a friend opens your WhatsApp link, their browser reconstructs the exact same questions and compares both results.',
        },
        {
          title: '4. Protecting Streaks & Optimizing Speed vs Accuracy',
          body: 'Chained correct answers multiply your streak bonus (+25 pts per step), whereas one rushed guess resets the streak to zero. Spending a small hint fee when stuck often preserves a lucrative streak and improves total seconds.',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      localNotice:
        '100% client-side mental math, logic riddle, and math puzzle challenge game. Challenges are encoded in the share link without a backend, and all scores and notes run locally in your browser without AI API calls.',
    },
    footer: {
      brandNote: 'LogicMathCue · Deterministic mental math & logic challenge arena',
      canonicalNotice: 'Canonical origin: https://logicmathcue.bastelar.com',
    },
  },

  es: {
    seo: {
      title: 'LogicMathCue — Reto de Cálculo Mental, Acertijos Lógicos y Matemáticos',
      description:
        'Juega rondas rápidas de cálculo mental, acertijos lógicos y retos matemáticos. Encadena rachas, mide segundos y envía un reto o revancha por enlace y WhatsApp sin registro.',
      ogTitle: 'LogicMathCue — Reto de Cálculo Mental y Acertijos por WhatsApp',
      ogDescription:
        'Reta a tus amigos por WhatsApp con la misma ronda exacta de cálculo mental y acertijos lógicos. Compara puntos, aciertos y segundos y devuelve la revancha.',
      howToName: 'Cómo jugar y enviar un reto de cálculo mental y lógica por WhatsApp',
      howToSteps: [
        {
          name: 'Elige modalidad, dificultad y duración',
          text: 'Selecciona Mixto, Cálculo mental, Acertijos lógicos o Acertijos matemáticos en nivel Estándar o Reto con 6, 8 o 10 desafíos.',
        },
        {
          name: 'Resuelve con esquemas SVG y mantén la racha',
          text: 'Apóyate en el esquema visual LogicMathSvg, usa una pista opcional si la necesitas y encadena aciertos mientras corre el cronómetro.',
        },
        {
          name: 'Comparte por WhatsApp y compara marcas',
          text: 'Envía el enlace codificado por WhatsApp para que tu rival juegue exactamente las mismas preguntas, compare puntos y segundos y devuelva revancha.',
        },
      ],
      faqItems: [
        {
          question: '¿Cómo permite el enlace de WhatsApp jugar exactamente la misma ronda?',
          answer:
            'LogicMathCue codifica la semilla determinista, modalidad, dificultad, longitud y tu marca de puntos, aciertos y segundos en el parámetro ?c= de la URL, sin servidor ni registro.',
        },
        {
          question: '¿Cómo puntúan las rachas, las pistas y los empates frente al rival?',
          answer:
            'Cada acierto suma 100 puntos base (150 en Reto) más +25 por cada acierto consecutivo en racha. La pista resta un coste visible (−30 o −45 pts) y los empates a puntos se deciden por menor tiempo en segundos.',
        },
        {
          question: '¿Puedo guardar mis marcas, exportar en JSON e imprimir en papel?',
          answer:
            'Sí. Todas las marcas, racha máxima, historial y notas se guardan en localStorage con exportación/importación JSON e impresión limpia mediante @media print.',
        },
        {
          question: '¿Utiliza alguna API externa o llamadas de pago a IA?',
          answer:
            'No. Todo el generador de cálculo mental, banco de acertijos, esquemas SVG y sistema de retos funciona 100% en local en tu navegador.',
        },
      ],
    },
    nav: {
      play: 'Jugar Reto',
      modes: 'Modalidades',
      records: 'Marcas y Notas',
      guide: 'Guía y FAQ',
      languageLabel: 'Idioma',
    },
    hero: {
      kicker: 'Arena determinista de ingenio · Reto por enlace y WhatsApp',
      title: 'Reto de Cálculo Mental, Acertijos Lógicos y Enigmas Matemáticos',
      subtitle:
        'Entrena cálculo rápido, deducción lógica y patrones numéricos con esquemas SVG claros. Encadena rachas, cronometra tus segundos y reta a tus amigos por WhatsApp para jugar la misma ronda exacta.',
      quickStartCta: 'Empezar Ronda Rápida',
      howChallengeWorks: 'Codificado en la URL · Sin servidor ni registro',
    },
    setup: {
      title: 'Configura tu Ronda',
      modeLabel: 'Modalidad',
      modes: {
        mixed: 'Mixto (Todo)',
        mental: 'Cálculo Mental',
        logic: 'Acertijos Lógicos',
        puzzle: 'Acertijos Matemáticos',
      },
      modeDescriptions: {
        mixed: 'Alternancia equilibrada de cálculo mental, deducción lógica y sucesiones.',
        mental: 'Porcentajes rápidos, operaciones en cadena, proporciones y descomposición.',
        logic: 'Ordenaciones deductivas, cajas con verdad/mentira, balanzas y conjuntos.',
        puzzle: 'Sucesiones de segundo orden, ecuaciones con símbolos, matrices 3×3 y ángulos.',
      },
      difficultyLabel: 'Dificultad',
      standard: 'Estándar',
      challenge: 'Reto',
      lengthLabel: 'Longitud',
      challengesUnit: 'retos',
      nicknameLabel: 'Tu nombre para el reto (opcional)',
      nicknamePlaceholder: 'Ej. Lucía',
      startRound: 'Empezar Reto',
      soundOn: 'Sonido activado',
      soundOff: 'Sonido silenciado',
      copyFreshLink: 'Copiar enlace de ronda compartible',
      linkCopied: 'Enlace copiado',
    },
    rivalBanner: {
      title: 'Reto de Rival Recibido',
      subtitle: 'Juega exactamente las mismas preguntas y supera esta marca:',
      rivalNameFallback: 'Retador',
      targetScore: 'Puntos a batir',
      targetAccuracy: 'Aciertos',
      targetTime: 'Tiempo',
      targetStreak: 'Racha máx.',
      acceptChallenge: 'Aceptar y Jugar Misma Ronda',
      dismissChallenge: 'Jugar en Solitario',
    },
    hud: {
      questionOf: 'Reto',
      score: 'Puntos',
      correct: 'Aciertos',
      wrong: 'Fallos',
      streak: 'Racha',
      seconds: 'Segundos',
      rivalTarget: 'Marca rival',
      categories: {
        mental: 'Cálculo Mental',
        logic: 'Acertijo Lógico',
        puzzle: 'Acertijo Matemático',
      },
    },
    play: {
      svgTitle: 'Esquema Visual de Patrón y Relación',
      useHint: 'Ver Pista',
      hintCostLabel: 'Coste',
      hintRevealed: 'Pista',
      numericPlaceholder: 'Escribe número…',
      submitNumber: 'Comprobar',
      orPickOption: 'Elige respuesta (teclas 1–4):',
      correctFeedback: '¡Exacto!',
      wrongFeedback: 'No es correcto.',
      correctAnswerWas: 'Respuesta correcta',
      nextChallenge: 'Siguiente Reto',
      finishRound: 'Ver Resultado y Compartir',
      abortRound: 'Reiniciar / Configurar',
      keyboardTip: 'Consejo: usa las teclas 1–4 para responder y Enter para avanzar.',
    },
    summary: {
      title: 'Ronda Completada',
      subtitle: 'Reto determinista listo para compartir y comparar',
      pointsLabel: 'Puntos Totales',
      accuracyLabel: 'Aciertos',
      timeLabel: 'Tiempo Total',
      bestStreakLabel: 'Mejor Racha',
      hintsLabel: 'Pistas Usadas',
      comparisonTitle: 'Comparativa Directa',
      youLabel: 'Tú',
      rivalLabel: 'Rival',
      outcomeWin: '¡Victoria — Has superado la marca rival!',
      outcomeTie: '¡Empate exacto de foto finish!',
      outcomeLoss: 'El rival sigue delante — ¿Le envías una revancha?',
      shareWhatsApp: 'Retar por WhatsApp',
      copyChallengeLink: 'Copiar Enlace del Reto',
      sendRematchWhatsApp: 'Enviar Revancha por WhatsApp',
      copyRematchLink: 'Copiar Enlace de Revancha',
      playNewRound: 'Jugar Nueva Ronda',
      printSummary: 'Imprimir Resumen',
      breakdownTitle: 'Desglose de Retos y Explicaciones',
      whatsAppTemplate:
        '¡Reto LogicMathCue! Conseguí {score} pts ({correct}/{total} aciertos, racha {streak}) en {seconds}s en {mode} ({difficulty}). Supera mi marca en la misma ronda exacta: {url}',
      whatsAppRematchTemplate:
        '¡Revancha LogicMathCue! Jugué tu ronda y logré {score} pts ({correct}/{total}) en {seconds}s. Ahora supera mi nueva ronda de revancha: {url}',
      freshChallengeTemplate:
        '¿Puedes superar esta ronda de LogicMathCue ({mode}, {difficulty}, {total} retos)? Juega exactamente las mismas preguntas aquí: {url}',
    },
    records: {
      title: 'Marcas Locales, Historial y Notas',
      subtitle: 'Guardado 100% en tu navegador con copia JSON e impresión limpia en papel',
      bestScore: 'Mejor Puntuación',
      bestStreak: 'Racha Máxima',
      roundsPlayed: 'Rondas Jugadas',
      accuracyRate: 'Precisión Global',
      historyTitle: 'Historial Reciente',
      emptyHistory: 'Completa una ronda para guardar puntos, aciertos y segundos.',
      notesTitle: 'Bloc de Atajos y Estrategias',
      notesPlaceholder: 'Anota trucos de cálculo mental, reglas de sucesiones o marcas de amigos…',
      exportJson: 'Exportar JSON',
      importJson: 'Importar JSON',
      importSuccess: 'Copia JSON importada correctamente.',
      importError: 'Archivo JSON no válido. No se han aplicado cambios.',
      printSheet: 'Imprimir Hoja',
      clearData: 'Borrar Datos Locales',
      confirmClear: 'Confirmar Borrado',
      cancelClear: 'Cancelar',
      vsRival: 'vs Rival',
    },
    affiliate: {
      title: 'Material Recomendado de Lógica, Cálculo y Concentración',
      subtitle: 'Juegos, temporizadores y libros de enigmas superventas en Amazon.es',
      approxPricePrefix: 'Aprox.',
      viewOnAmazon: 'Ver en Amazon.es',
      disclosure:
        'Aviso de afiliado: En calidad de Afiliado de Amazon (bastelar-21), LogicMathCue obtiene ingresos por compras adscritas sin coste adicional para ti.',
    },
    ads: {
      label: 'Publicidad',
    },
    guide: {
      title: 'Cómo Dominar el Cálculo Mental, Acertijos Lógicos y Retos por WhatsApp',
      intro:
        'Practicar rondas cortas cronometradas mejora la velocidad de cálculo, la memoria de trabajo y la deducción mucho más rápido que leer teoría.',
      articles: [
        {
          title: '1. Entrena el cálculo mental sin depender de la calculadora',
          body: 'Descompón multiplicaciones en decenas y unidades (ej. 14 × 26 = 14 × 20 + 14 × 6), calcula porcentajes usando bloques de 10% y 5%, y aprovecha atajos algebraicos como la diferencia de cuadrados: a² − b² = (a − b)(a + b).',
        },
        {
          title: '2. Método práctico para acertijos lógicos y patrones matemáticos',
          body: 'Antes de mirar las opciones, analiza el esquema LogicMathSvg: ordena posiciones en una línea, detecta qué dos frases se contradicen en acertijos de verdad/mentira y revisa las diferencias de primer y segundo orden en las sucesiones.',
        },
        {
          title: '3. Cómo funcionan los retos por WhatsApp sin servidor ni cuentas',
          body: 'Cada ronda genera una semilla determinista que viaja codificada dentro del parámetro ?c= junto con tus puntos, aciertos y segundos. Cuando tu amigo abre el enlace desde WhatsApp, su navegador reconstruye exactamente las mismas preguntas.',
        },
        {
          title: '4. Cómo proteger la racha y equilibrar velocidad con precisión',
          body: 'Encadenar aciertos suma +25 puntos extra por cada paso de racha, mientras que un fallo por precipitación la reinicia a cero. Usar una pista a tiempo suele ser más rentable que romper una racha larga.',
        },
      ],
      faqTitle: 'Preguntas Frecuentes sobre los Retos',
      localNotice:
        '100% client-side mental math, logic riddle, and math puzzle challenge game. Challenges are encoded in the share link without a backend, and all scores and notes run locally in your browser without AI API calls.',
    },
    footer: {
      brandNote: 'LogicMathCue · Arena determinista de cálculo mental y acertijos',
      canonicalNotice: 'Dominio canónico: https://logicmathcue.bastelar.com',
    },
  },

  fr: {
    seo: {
      title: 'LogicMathCue — Défi Calcul Mental, Énigmes Logiques & Maths',
      description:
        'Jouez des séries rapides de calcul mental, énigmes logiques et casse-têtes mathématiques. Enchaînez les séries, battez le chrono et défiez vos amis sur WhatsApp sans serveur.',
      ogTitle: 'LogicMathCue — Défi Calcul Mental & Énigmes sur WhatsApp',
      ogDescription:
        'Défiez vos amis sur WhatsApp sur la même manche exacte. Comparez points, bonnes réponses et secondes, puis envoyez une revanche.',
      howToName: 'Comment jouer et envoyer un défi calcul mental sur WhatsApp',
      howToSteps: [
        {
          name: 'Choisissez mode, difficulté et longueur',
          text: 'Sélectionnez Mixte, Calcul mental, Énigmes logiques ou Casse-têtes maths en niveau Standard ou Défi (6, 8 ou 10 défis).',
        },
        {
          name: 'Résolvez avec les schémas SVG et gardez la série',
          text: 'Appuyez-vous sur le schéma LogicMathSvg, utilisez un indice optionnel et enchaînez les bonnes réponses sous chrono.',
        },
        {
          name: 'Partagez sur WhatsApp et comparez les scores',
          text: 'Envoyez le lien encodé sur WhatsApp afin que votre adversaire joue exactement la même manche et lance une revanche.',
        },
      ],
      faqItems: [
        {
          question: 'Comment le lien WhatsApp permet-il de jouer exactement la même manche ?',
          answer:
            'LogicMathCue encode la graine déterministe, le mode, la difficulté, la longueur et votre score (points, précision, secondes) directement dans le paramètre ?c= de l’URL, sans serveur.',
        },
        {
          question: 'Comment sont calculés les bonus de série et les égalités ?',
          answer:
            'Chaque bonne réponse rapporte 100 pts (150 en Défi) plus +25 pts par étape de série consécutive. En cas d’égalité de points, le temps en secondes départage les joueurs.',
        },
        {
          question: 'Puis-je sauvegarder mes records en JSON et imprimer ?',
          answer:
            'Oui, tout est stocké localement dans localStorage avec export/import JSON et mise en page d’impression @media print.',
        },
        {
          question: 'Y a-t-il des appels API payants ou une IA externe ?',
          answer:
            'Non, tout fonctionne à 100 % localement dans votre navigateur.',
        },
      ],
    },
    nav: {
      play: 'Jouer',
      modes: 'Modes',
      records: 'Records & Notes',
      guide: 'Guide & FAQ',
      languageLabel: 'Langue',
    },
    hero: {
      kicker: 'Arène déterministe · Défi par lien & WhatsApp',
      title: 'Défi Calcul Mental, Énigmes Logiques & Casse-Têtes Maths',
      subtitle:
        'Entraînez calcul rapide, déduction et suites numériques avec des schémas SVG clairs. Battez le chrono, partagez la manche exacte sur WhatsApp et prenez votre revanche.',
      quickStartCta: 'Lancer une Manche',
      howChallengeWorks: 'Encodé dans l’URL · Sans inscription',
    },
    setup: {
      title: 'Configurer la Manche',
      modeLabel: 'Mode de jeu',
      modes: {
        mixed: 'Tout Mixte',
        mental: 'Calcul Mental',
        logic: 'Énigmes Logiques',
        puzzle: 'Casse-Têtes Maths',
      },
      modeDescriptions: {
        mixed: 'Rotation équilibrée de calcul mental, déduction logique et suites.',
        mental: 'Pourcentages, opérations en chaîne, proportions et décomposition.',
        logic: 'Classements déductifs, boîtes vérité/mensonge, balances et ensembles.',
        puzzle: 'Suites du second ordre, équations à symboles, matrices 3×3 et angles.',
      },
      difficultyLabel: 'Difficulté',
      standard: 'Standard',
      challenge: 'Défi',
      lengthLabel: 'Longueur',
      challengesUnit: 'défis',
      nicknameLabel: 'Votre pseudo (optionnel)',
      nicknamePlaceholder: 'Ex. Camille',
      startRound: 'Démarrer',
      soundOn: 'Son activé',
      soundOff: 'Son coupé',
      copyFreshLink: 'Copier le lien de manche',
      linkCopied: 'Lien copié',
    },
    rivalBanner: {
      title: 'Défi d’un Adversaire',
      subtitle: 'Jouez exactement les mêmes questions et battez ce score :',
      rivalNameFallback: 'Adversaire',
      targetScore: 'Points à battre',
      targetAccuracy: 'Précision',
      targetTime: 'Temps',
      targetStreak: 'Meilleure série',
      acceptChallenge: 'Relever le Défi',
      dismissChallenge: 'Jouer en Solo',
    },
    hud: {
      questionOf: 'Défi',
      score: 'Points',
      correct: 'Justes',
      wrong: 'Fautes',
      streak: 'Série',
      seconds: 'Secondes',
      rivalTarget: 'Cible rival',
      categories: {
        mental: 'Calcul Mental',
        logic: 'Énigme Logique',
        puzzle: 'Casse-Tête Maths',
      },
    },
    play: {
      svgTitle: 'Schéma Visuel de Motif et Relation',
      useHint: 'Voir l’indice',
      hintCostLabel: 'Coût',
      hintRevealed: 'Indice',
      numericPlaceholder: 'Entrer un nombre…',
      submitNumber: 'Valider',
      orPickOption: 'Choisissez une réponse (touches 1–4) :',
      correctFeedback: 'Exact !',
      wrongFeedback: 'Pas tout à fait.',
      correctAnswerWas: 'Bonne réponse',
      nextChallenge: 'Défi Suivant',
      finishRound: 'Voir le Score & Partager',
      abortRound: 'Recommencer',
      keyboardTip: 'Astuce : touches 1–4 pour répondre, Entrée pour continuer.',
    },
    summary: {
      title: 'Manche Terminée',
      subtitle: 'Défi déterministe prêt à partager et comparer',
      pointsLabel: 'Score Total',
      accuracyLabel: 'Précision',
      timeLabel: 'Temps Écoulé',
      bestStreakLabel: 'Meilleure Série',
      hintsLabel: 'Indices Utilisés',
      comparisonTitle: 'Comparatif Direct',
      youLabel: 'Vous',
      rivalLabel: 'Adversaire',
      outcomeWin: 'Victoire — Vous avez battu le score rival !',
      outcomeTie: 'Égalité parfaite !',
      outcomeLoss: 'L’adversaire garde l’avantage — Revanche ?',
      shareWhatsApp: 'Défier sur WhatsApp',
      copyChallengeLink: 'Copier le Lien',
      sendRematchWhatsApp: 'Envoyer Revanche WhatsApp',
      copyRematchLink: 'Copier Lien Revanche',
      playNewRound: 'Nouvelle Manche',
      printSummary: 'Imprimer',
      breakdownTitle: 'Détail des Défis & Explications',
      whatsAppTemplate:
        'Défi LogicMathCue ! J’ai marqué {score} pts ({correct}/{total}, série {streak}) en {seconds}s sur {mode} ({difficulty}). Bats mon score sur la même manche : {url}',
      whatsAppRematchTemplate:
        'Revanche LogicMathCue ! J’ai obtenu {score} pts ({correct}/{total}) en {seconds}s sur ta manche. À toi de battre ma revanche : {url}',
      freshChallengeTemplate:
        'Peux-tu battre cette manche LogicMathCue ({mode}, {difficulty}, {total} défis) ? Joue les mêmes questions ici : {url}',
    },
    records: {
      title: 'Records Locaux, Historique & Notes',
      subtitle: 'Enregistré à 100 % dans votre navigateur avec export JSON et impression',
      bestScore: 'Meilleur Score',
      bestStreak: 'Série Max',
      roundsPlayed: 'Manches Jouées',
      accuracyRate: 'Précision Globale',
      historyTitle: 'Historique Récent',
      emptyHistory: 'Terminez une manche pour enregistrer vos scores et temps.',
      notesTitle: 'Bloc-notes Stratégie & Calcul',
      notesPlaceholder: 'Notez vos astuces de calcul mental ou scores d’amis…',
      exportJson: 'Exporter JSON',
      importJson: 'Importer JSON',
      importSuccess: 'Sauvegarde JSON importée.',
      importError: 'Fichier JSON invalide.',
      printSheet: 'Imprimer la Fiche',
      clearData: 'Réinitialiser',
      confirmClear: 'Confirmer',
      cancelClear: 'Annuler',
      vsRival: 'vs Rival',
    },
    affiliate: {
      title: 'Sélection Logique, Calcul & Concentration',
      subtitle: 'Jeux de stratégie, minuteurs et recueils d’énigmes populaires sur Amazon.es',
      approxPricePrefix: 'Env.',
      viewOnAmazon: 'Voir sur Amazon.es',
      disclosure:
        'Mention d’affiliation : En tant que Partenaire Amazon (bastelar-21), LogicMathCue perçoit une commission sur les achats éligibles sans surcoût.',
    },
    ads: {
      label: 'Annonce',
    },
    guide: {
      title: 'Progresser en Calcul Mental, Logique et Défis WhatsApp',
      intro:
        'Des séries courtes et chronométrées stimulent la mémoire de travail et la rapidité bien plus efficacement qu’une lecture passive.',
      articles: [
        {
          title: '1. Calculer vite sans calculatrice',
          body: 'Décomposez les produits en dizaines et unités, ancrez vos pourcentages sur 10 % et 5 %, et exploitez des raccourcis comme a² − b² = (a − b)(a + b).',
        },
        {
          title: '2. Méthode pour les énigmes logiques et suites',
          body: 'Observez le schéma LogicMathSvg : placez les classements sur une ligne, repérez les contradictions dans les énigmes vrai/faux et examinez les écarts de second ordre.',
        },
        {
          title: '3. Fonctionnement des défis WhatsApp sans serveur',
          body: 'Chaque manche encode sa graine et vos résultats dans le paramètre ?c=. Votre ami joue exactement les mêmes questions dans son navigateur.',
        },
        {
          title: '4. Préserver sa série et gérer le chrono',
          body: 'Chaque réponse juste en série ajoute +25 pts. Un indice bien placé coûte moins cher qu’une série brisée par une erreur précipitée.',
        },
      ],
      faqTitle: 'Questions Fréquentes',
      localNotice:
        '100% client-side mental math, logic riddle, and math puzzle challenge game. Challenges are encoded in the share link without a backend, and all scores and notes run locally in your browser without AI API calls.',
    },
    footer: {
      brandNote: 'LogicMathCue · Arène déterministe de calcul mental & logique',
      canonicalNotice: 'Origine canonique : https://logicmathcue.bastelar.com',
    },
  },

  de: {
    seo: {
      title: 'LogicMathCue — Kopfrechnen, Logikrätsel & Mathe-Challenge',
      description:
        'Spiele schnelle Runden aus Kopfrechnen, Logikrätseln und Mathe-Knobeleien. Halte Serien, miss Sekunden und teile identische Duelle direkt per WhatsApp-Link.',
      ogTitle: 'LogicMathCue — Kopfrechnen & Logik-Duell per WhatsApp',
      ogDescription:
        'Fordere Freunde per WhatsApp-Link auf exakt derselben Runde heraus. Vergleiche Punkte, Treffer und Sekunden mit direkter Revanche.',
      howToName: 'So spielst und teilst du eine Kopfrechen-Challenge per WhatsApp',
      howToSteps: [
        {
          name: 'Modus, Schwierigkeit und Rundenlänge wählen',
          text: 'Wähle Gemischt, Kopfrechnen, Logikrätsel oder Mathe-Puzzle in Standard oder Challenge mit 6, 8 oder 10 Aufgaben.',
        },
        {
          name: 'Mit SVG-Skizze lösen und Serie aufbauen',
          text: 'Nutze das LogicMathSvg-Schema, decke bei Bedarf einen Hinweis auf und sammle Serien-Boni unter laufender Uhr.',
        },
        {
          name: 'Per WhatsApp teilen und Ergebnisse vergleichen',
          text: 'Sende den codierten Link per WhatsApp, damit dein Gegner genau dieselbe Runde spielt und eine Revanche zurückschickt.',
        },
      ],
      faqItems: [
        {
          question: 'Wie spielt mein Freund über den WhatsApp-Link exakt dieselbe Runde?',
          answer:
            'LogicMathCue speichert Seed, Modus, Schwierigkeit, Länge sowie deine Punkte, Treffer und Sekunden direkt im ?c=-Link — ganz ohne Server.',
        },
        {
          question: 'Wie werden Serien, Hinweise und Gleichstände gewertet?',
          answer:
            'Richtige Antworten geben 100 Punkte (150 in Challenge) plus +25 pro Serien-Schritt. Bei Punktgleichheit entscheiden die schnelleren Sekunden.',
        },
        {
          question: 'Kann ich Rekorde als JSON sichern und ausdrucken?',
          answer:
            'Ja. Alle Bestwerte, Notizen und Runden landen lokal in localStorage mit JSON-Export/Import und sauberer Druckansicht.',
        },
        {
          question: 'Werden externe KI-APIs verwendet?',
          answer:
            'Nein, die gesamte Anwendung läuft zu 100 % lokal und deterministisch im Browser.',
        },
      ],
    },
    nav: {
      play: 'Spielen',
      modes: 'Modi',
      records: 'Rekorde & Notizen',
      guide: 'Tipps & FAQ',
      languageLabel: 'Sprache',
    },
    hero: {
      kicker: 'Deterministische Rätsel-Arena · Link- & WhatsApp-Duell',
      title: 'Kopfrechnen, Logikrätsel & Mathe-Puzzle Challenge',
      subtitle:
        'Trainiere schnelles Rechnen, logische Deduktion und Zahlenmuster mit klaren SVG-Schemata. Schlage Bestzeiten, teile exakt dieselbe Runde per WhatsApp und fordere zur Revanche heraus.',
      quickStartCta: 'Runde jetzt starten',
      howChallengeWorks: 'Direkt in der URL codiert · Ohne Anmeldung',
    },
    setup: {
      title: 'Runde konfigurieren',
      modeLabel: 'Spielmodus',
      modes: {
        mixed: 'Gemischt',
        mental: 'Kopfrechnen',
        logic: 'Logikrätsel',
        puzzle: 'Mathe-Puzzles',
      },
      modeDescriptions: {
        mixed: 'Ausgewogener Mix aus Kopfrechnen, Logik und Zahlenrätseln.',
        mental: 'Prozente, Kettenrechnen, Verhältnisse und Zerlegungstrick.',
        logic: 'Reihenfolgen, Wahrheits-/Lügen-Boxen, Balkenwaage und Mengenlogik.',
        puzzle: 'Zahlenfolgen 2. Ordnung, Symbolgleichungen, 3×3-Matrizen und Winkel.',
      },
      difficultyLabel: 'Schwierigkeit',
      standard: 'Standard',
      challenge: 'Challenge',
      lengthLabel: 'Rundenlänge',
      challengesUnit: 'Aufgaben',
      nicknameLabel: 'Dein Name (optional)',
      nicknamePlaceholder: 'z. B. Lukas',
      startRound: 'Runde starten',
      soundOn: 'Ton an',
      soundOff: 'Ton aus',
      copyFreshLink: 'Runden-Link kopieren',
      linkCopied: 'Link kopiert',
    },
    rivalBanner: {
      title: 'Eingehende Rivalen-Challenge',
      subtitle: 'Spiele exakt dieselben Aufgaben und überbiete diese Marke:',
      rivalNameFallback: 'Herausforderer',
      targetScore: 'Zielpunkte',
      targetAccuracy: 'Treffer',
      targetTime: 'Zeit',
      targetStreak: 'Max. Serie',
      acceptChallenge: 'Challenge annehmen',
      dismissChallenge: 'Solo spielen',
    },
    hud: {
      questionOf: 'Aufgabe',
      score: 'Punkte',
      correct: 'Richtig',
      wrong: 'Falsch',
      streak: 'Serie',
      seconds: 'Sekunden',
      rivalTarget: 'Rivalen-Ziel',
      categories: {
        mental: 'Kopfrechnen',
        logic: 'Logikrätsel',
        puzzle: 'Mathe-Puzzle',
      },
    },
    play: {
      svgTitle: 'Visuelles Muster- & Relationsschema',
      useHint: 'Hinweis zeigen',
      hintCostLabel: 'Kosten',
      hintRevealed: 'Hinweis',
      numericPlaceholder: 'Zahl eingeben…',
      submitNumber: 'Prüfen',
      orPickOption: 'Antwort wählen (Tasten 1–4):',
      correctFeedback: 'Richtig!',
      wrongFeedback: 'Leider falsch.',
      correctAnswerWas: 'Richtige Antwort',
      nextChallenge: 'Nächste Aufgabe',
      finishRound: 'Ergebnis & Teilen',
      abortRound: 'Neu starten',
      keyboardTip: 'Tipp: Tasten 1–4 zum Antworten, Enter für weiter.',
    },
    summary: {
      title: 'Runde abgeschlossen',
      subtitle: 'Deterministische Challenge bereit zum Teilen',
      pointsLabel: 'Gesamtpunkte',
      accuracyLabel: 'Trefferquote',
      timeLabel: 'Zeitbedarf',
      bestStreakLabel: 'Beste Serie',
      hintsLabel: 'Hinweise',
      comparisonTitle: 'Direkter Vergleich',
      youLabel: 'Du',
      rivalLabel: 'Rivale',
      outcomeWin: 'Sieg — Du hast den Rivalen geschlagen!',
      outcomeTie: 'Exakter Gleichstand!',
      outcomeLoss: 'Der Rivale liegt vorn — Revanche senden?',
      shareWhatsApp: 'Per WhatsApp fordern',
      copyChallengeLink: 'Challenge-Link kopieren',
      sendRematchWhatsApp: 'Revanche per WhatsApp',
      copyRematchLink: 'Revanche-Link kopieren',
      playNewRound: 'Neue Runde spielen',
      printSummary: 'Drucken',
      breakdownTitle: 'Aufgaben & Erklärungen',
      whatsAppTemplate:
        'LogicMathCue Challenge! Ich habe {score} Pkt. ({correct}/{total}, Serie {streak}) in {seconds}s bei {mode} ({difficulty}) erreicht. Überbiete mich in derselben Runde: {url}',
      whatsAppRematchTemplate:
        'LogicMathCue Revanche! Ich habe deine Runde mit {score} Pkt. ({correct}/{total}) in {seconds}s gespielt. Schlag meine neue Revanche-Runde: {url}',
      freshChallengeTemplate:
        'Schaffst du diese LogicMathCue-Runde ({mode}, {difficulty}, {total} Aufgaben)? Spiele exakt dieselben Fragen: {url}',
    },
    records: {
      title: 'Lokale Rekorde, Verlauf & Notizen',
      subtitle: '100 % lokal gespeichert mit JSON-Backup und Druckfunktion',
      bestScore: 'Bestwert',
      bestStreak: 'Längste Serie',
      roundsPlayed: 'Runden gesamt',
      accuracyRate: 'Trefferquote',
      historyTitle: 'Letzte Runden',
      emptyHistory: 'Beende eine Runde, um Punkte, Treffer und Sekunden zu speichern.',
      notesTitle: 'Rechentricks & Notizblock',
      notesPlaceholder: 'Notiere dir Rechenwege, Musterregeln oder Freundes-Rekorde…',
      exportJson: 'JSON exportieren',
      importJson: 'JSON importieren',
      importSuccess: 'JSON-Backup erfolgreich geladen.',
      importError: 'Ungültige JSON-Datei.',
      printSheet: 'Blatt drucken',
      clearData: 'Daten zurücksetzen',
      confirmClear: 'Wirklich löschen',
      cancelClear: 'Abbrechen',
      vsRival: 'vs Rivale',
    },
    affiliate: {
      title: 'Empfohlene Logik-, Mathe- & Fokus-Tools',
      subtitle: 'Beliebte Knobelspiele, Timer und Rätselbücher auf Amazon.es',
      approxPricePrefix: 'Ca.',
      viewOnAmazon: 'Auf Amazon.es ansehen',
      disclosure:
        'Affiliate-Hinweis: Als Amazon-Partner (bastelar-21) verdient LogicMathCue an qualifizierten Verkäufen ohne Mehrkosten für dich.',
    },
    ads: {
      label: 'Anzeige',
    },
    guide: {
      title: 'Kopfrechnen, Logikrätsel & WhatsApp-Duelle meistern',
      intro:
        'Kurze Sprints auf Zeit trainieren Arbeitsgedächtnis und Rechentempo deutlich nachhaltiger als passives Lesen.',
      articles: [
        {
          title: '1. Kopfrechnen ohne Taschenrechner trainieren',
          body: 'Zerlege Produkte in Zehner und Einer, baue Prozente aus 10 % und 5 % zusammen und nutze Abkürzungen wie a² − b² = (a − b)(a + b).',
        },
        {
          title: '2. Systematik für Logikrätsel und Zahlenfolgen',
          body: 'Nutze das LogicMathSvg-Schema als Gedankenstütze: Ordne Hinweise auf einer Skala, suche Widersprüche bei Wahr/Falsch-Rätseln und prüfe Differenzen zweiter Ordnung.',
        },
        {
          title: '3. WhatsApp-Challenges ohne Server',
          body: 'Jede Runde steckt als deterministischer Seed direkt im ?c=-Parameter inklusive deiner Punkte und Sekunden. Dein Gegenüber spielt exakt dieselben Aufgaben.',
        },
        {
          title: '4. Serien schützen statt raten',
          body: 'Jede richtige Antwort in Folge bringt +25 Serien-Punkte. Ein gezielter Hinweis bewahrt oft deine Serie vor einem voreiligen Fehler.',
        },
      ],
      faqTitle: 'Häufige Fragen',
      localNotice:
        '100% client-side mental math, logic riddle, and math puzzle challenge game. Challenges are encoded in the share link without a backend, and all scores and notes run locally in your browser without AI API calls.',
    },
    footer: {
      brandNote: 'LogicMathCue · Deterministische Kopfrechen- & Logik-Arena',
      canonicalNotice: 'Kanonische Domain: https://logicmathcue.bastelar.com',
    },
  },

  pt: {
    seo: {
      title: 'LogicMathCue — Desafio de Cálculo Mental, Lógica e Enigmas',
      description:
        'Jogue rondas rápidas de cálculo mental, enigmas lógicos e desafios matemáticos. Acumule sequências, meça segundos e envie desafios ou desforras por WhatsApp.',
      ogTitle: 'LogicMathCue — Desafio de Cálculo Mental e Lógica no WhatsApp',
      ogDescription:
        'Desafie amigos no WhatsApp na mesma ronda exata. Compare pontos, acertos e segundos e envie uma desforra imediata.',
      howToName: 'Como jogar e enviar um desafio de cálculo mental pelo WhatsApp',
      howToSteps: [
        {
          name: 'Escolha modo, dificuldade e duração',
          text: 'Selecione Misto, Cálculo Mental, Enigmas Lógicos ou Desafios Matemáticos em Padrão ou Desafio com 6, 8 ou 10 questões.',
        },
        {
          name: 'Resolva com esquemas SVG e mantenha a sequência',
          text: 'Observe o diagrama LogicMathSvg, use uma dica opcional se precisar e encadeie acertos com o cronómetro ativo.',
        },
        {
          name: 'Partilhe no WhatsApp e compare pontuações',
          text: 'Envie o link codificado pelo WhatsApp para o seu amigo jogar exatamente a mesma ronda, comparar pontos e segundos e pedir desforra.',
        },
      ],
      faqItems: [
        {
          question: 'Como o link do WhatsApp permite jogar exatamente a mesma ronda?',
          answer:
            'O LogicMathCue codifica a semente determinista, modo, dificuldade, duração e a sua marca no parâmetro ?c= do URL, sem servidor.',
        },
        {
          question: 'Como funcionam as sequências, dicas e desempates?',
          answer:
            'Cada acerto dá 100 pts (150 em Desafio) mais +25 por acerto seguido. Em caso de empate, vence quem gastou menos segundos.',
        },
        {
          question: 'Posso guardar recordes em JSON e imprimir?',
          answer:
            'Sim, tudo fica guardado no localStorage com exportação/importação JSON e folha limpa para impressão (@media print).',
        },
        {
          question: 'Usa alguma API externa ou IA paga?',
          answer:
            'Não, todo o jogo funciona 100% localmente no navegador.',
        },
      ],
    },
    nav: {
      play: 'Jogar',
      modes: 'Modos',
      records: 'Recordes e Notas',
      guide: 'Guia e FAQ',
      languageLabel: 'Idioma',
    },
    hero: {
      kicker: 'Arena determinista de raciocínio · Link e WhatsApp',
      title: 'Desafio de Cálculo Mental, Enigmas Lógicos e Matemática',
      subtitle:
        'Treine cálculo rápido, dedução lógica e padrões numéricos com esquemas SVG nítidos. Encadeie acertos, registe os seus segundos e desafie amigos no WhatsApp na mesma ronda exata.',
      quickStartCta: 'Iniciar Ronda Rápida',
      howChallengeWorks: 'Codificado no URL · Sem registo',
    },
    setup: {
      title: 'Configurar Ronda',
      modeLabel: 'Modalidade',
      modes: {
        mixed: 'Tudo Misto',
        mental: 'Cálculo Mental',
        logic: 'Enigmas Lógicos',
        puzzle: 'Desafios Matemáticos',
      },
      modeDescriptions: {
        mixed: 'Rotação equilibrada de cálculo mental, lógica e sequências.',
        mental: 'Percentagens rápidas, cadeias de operações, proporções e atalhos.',
        logic: 'Ordenação dedutiva, caixas verdade/mentira, balanças e conjuntos.',
        puzzle: 'Sequências de 2.ª ordem, equações com símbolos, matrizes 3×3 e ângulos.',
      },
      difficultyLabel: 'Dificuldade',
      standard: 'Padrão',
      challenge: 'Desafio',
      lengthLabel: 'Duração',
      challengesUnit: 'desafios',
      nicknameLabel: 'O seu nome (opcional)',
      nicknamePlaceholder: 'Ex. Tiago',
      startRound: 'Começar Ronda',
      soundOn: 'Som ligado',
      soundOff: 'Som desligado',
      copyFreshLink: 'Copiar link partilhável da ronda',
      linkCopied: 'Link copiado',
    },
    rivalBanner: {
      title: 'Desafio de Rival Recebido',
      subtitle: 'Jogue exatamente as mesmas questões e supere esta marca:',
      rivalNameFallback: 'Desafiante',
      targetScore: 'Pontos a bater',
      targetAccuracy: 'Acertos',
      targetTime: 'Tempo',
      targetStreak: 'Melhor sequência',
      acceptChallenge: 'Aceitar e Jogar Mesma Ronda',
      dismissChallenge: 'Jogar a Solo',
    },
    hud: {
      questionOf: 'Desafio',
      score: 'Pontos',
      correct: 'Certas',
      wrong: 'Erradas',
      streak: 'Sequência',
      seconds: 'Segundos',
      rivalTarget: 'Meta rival',
      categories: {
        mental: 'Cálculo Mental',
        logic: 'Enigma Lógico',
        puzzle: 'Desafio Matemático',
      },
    },
    play: {
      svgTitle: 'Esquema Visual de Padrão e Relação',
      useHint: 'Ver Dica',
      hintCostLabel: 'Custo',
      hintRevealed: 'Dica',
      numericPlaceholder: 'Digite o número…',
      submitNumber: 'Confirmar',
      orPickOption: 'Escolha uma resposta (teclas 1–4):',
      correctFeedback: 'Certo!',
      wrongFeedback: 'Não foi desta.',
      correctAnswerWas: 'Resposta correta',
      nextChallenge: 'Próximo Desafio',
      finishRound: 'Ver Resultado e Partilhar',
      abortRound: 'Reiniciar',
      keyboardTip: 'Dica: use as teclas 1–4 para responder e Enter para avançar.',
    },
    summary: {
      title: 'Ronda Concluída',
      subtitle: 'Desafio determinista pronto para partilhar',
      pointsLabel: 'Pontuação Total',
      accuracyLabel: 'Precisão',
      timeLabel: 'Tempo Total',
      bestStreakLabel: 'Melhor Sequência',
      hintsLabel: 'Dicas Usadas',
      comparisonTitle: 'Comparação Direta',
      youLabel: 'Você',
      rivalLabel: 'Rival',
      outcomeWin: 'Vitória — Superou a marca do rival!',
      outcomeTie: 'Empate exato!',
      outcomeLoss: 'O rival continua à frente — Enviar desforra?',
      shareWhatsApp: 'Desafiar no WhatsApp',
      copyChallengeLink: 'Copiar Link do Desafio',
      sendRematchWhatsApp: 'Enviar Desforra no WhatsApp',
      copyRematchLink: 'Copiar Link de Desforra',
      playNewRound: 'Jogar Nova Ronda',
      printSummary: 'Imprimir Resumo',
      breakdownTitle: 'Resumo e Explicações',
      whatsAppTemplate:
        'Desafio LogicMathCue! Fiz {score} pts ({correct}/{total}, sequência {streak}) em {seconds}s em {mode} ({difficulty}). Bate a minha marca na mesma ronda: {url}',
      whatsAppRematchTemplate:
        'Desforra LogicMathCue! Joguei a tua ronda e fiz {score} pts ({correct}/{total}) em {seconds}s. Agora bate a minha nova ronda: {url}',
      freshChallengeTemplate:
        'Consegues superar esta ronda LogicMathCue ({mode}, {difficulty}, {total} desafios)? Joga as mesmas perguntas aqui: {url}',
    },
    records: {
      title: 'Recordes Locais, Histórico e Notas',
      subtitle: 'Guardado 100% no navegador com cópia JSON e impressão',
      bestScore: 'Melhor Pontuação',
      bestStreak: 'Sequência Máx.',
      roundsPlayed: 'Rondas Jogadas',
      accuracyRate: 'Precisão Global',
      historyTitle: 'Histórico Recente',
      emptyHistory: 'Complete uma ronda para guardar pontos, acertos e segundos.',
      notesTitle: 'Bloco de Atalhos e Estratégia',
      notesPlaceholder: 'Anote atalhos de cálculo mental, regras de sequências ou marcas…',
      exportJson: 'Exportar JSON',
      importJson: 'Importar JSON',
      importSuccess: 'Backup JSON importado com sucesso.',
      importError: 'Ficheiro JSON inválido.',
      printSheet: 'Imprimir Folha',
      clearData: 'Limpar Dados',
      confirmClear: 'Confirmar',
      cancelClear: 'Cancelar',
      vsRival: 'vs Rival',
    },
    affiliate: {
      title: 'Seleção de Lógica, Cálculo e Foco',
      subtitle: 'Jogos, temporizadores e livros de enigmas populares na Amazon.es',
      approxPricePrefix: 'Aprox.',
      viewOnAmazon: 'Ver na Amazon.es',
      disclosure:
        'Divulgação de afiliados: Como Associado da Amazon (bastelar-21), o LogicMathCue recebe comissões por compras elegíveis sem custo extra para si.',
    },
    ads: {
      label: 'Publicidade',
    },
    guide: {
      title: 'Como Dominar Cálculo Mental, Enigmas Lógicos e Desafios no WhatsApp',
      intro:
        'Sprints curtos e cronometrados desenvolvem agilidade numérica e dedução muito mais depressa do que a leitura passiva.',
      articles: [
        {
          title: '1. Treinar cálculo mental sem depender de calculadora',
          body: 'Decomponha multiplicações em dezenas e unidades, calcule percentagens a partir de 10% e 5% e use atalhos como a² − b² = (a − b)(a + b).',
        },
        {
          title: '2. Método para enigmas lógicos e sequências',
          body: 'Consulte o esquema LogicMathSvg antes de responder: alinhe pistas de ordem, identifique afirmações contraditórias e verifique diferenças de segunda ordem.',
        },
        {
          title: '3. Como funcionam os desafios por WhatsApp sem servidor',
          body: 'A semente da ronda e o seu resultado viajam codificados no parâmetro ?c=. Quando um amigo abre o link, joga exatamente as mesmas questões.',
        },
        {
          title: '4. Proteger a sequência e gerir o tempo',
          body: 'Acertos seguidos somam +25 pts por passo. Usar uma dica a tempo costuma render mais pontos do que arriscar perder a sequência.',
        },
      ],
      faqTitle: 'Perguntas Frequentes',
      localNotice:
        '100% client-side mental math, logic riddle, and math puzzle challenge game. Challenges are encoded in the share link without a backend, and all scores and notes run locally in your browser without AI API calls.',
    },
    footer: {
      brandNote: 'LogicMathCue · Arena determinista de cálculo mental e lógica',
      canonicalNotice: 'Domínio canónico: https://logicmathcue.bastelar.com',
    },
  },
};
