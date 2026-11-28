import type { LangCode } from '../types/game';

export const AMAZON_AFFILIATE_TAG = 'bastelar-21';

export function buildAmazonEsAffiliateUrl(searchTermOrPath: string): string {
  const base = 'https://www.amazon.es';
  let url: URL;

  if (searchTermOrPath.startsWith('http://') || searchTermOrPath.startsWith('https://')) {
    const parsed = new URL(searchTermOrPath);
    url = new URL(parsed.pathname + parsed.search, base);
  } else if (searchTermOrPath.startsWith('/')) {
    url = new URL(searchTermOrPath, base);
  } else {
    url = new URL('/s', base);
    url.searchParams.set('k', searchTermOrPath);
  }

  url.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
  return url.toString();
}

export interface AffiliateProductItem {
  id: string;
  imageSrc: string;
  approxPriceEur: string;
  amazonQuery: string;
  categoryByLang: Record<LangCode, string>;
  titleByLang: Record<LangCode, string>;
  noteByLang: Record<LangCode, string>;
}

export const AFFILIATE_PRODUCTS: AffiliateProductItem[] = [
  {
    id: 'speedcube-magnetic',
    imageSrc: '/src/assets/images/product_speedcube_logic_1795879028172.jpg',
    approxPriceEur: '14,99 €',
    amazonQuery: 'cubo rubik 3x3 magnetico velocidad',
    categoryByLang: {
      en: 'Spatial Logic',
      es: 'Lógica espacial',
      fr: 'Logique spatiale',
      de: 'Raumlogik',
      pt: 'Lógica espacial',
      ar: 'منطق مكاني',
      hi: 'स्थानिक तर्क',
      ru: 'Пространственная логика',
      zh: '空间逻辑',
      ja: '空間パズル',
    },
    titleByLang: {
      en: 'Magnetic 3×3 Speed Cube Puzzle',
      es: 'Cubo de velocidad magnético 3×3',
      fr: 'Cube de vitesse magnétique 3×3',
      de: 'Magnetischer 3×3 Speedcube',
      pt: 'Cubo mágico magnético 3×3',
      ar: 'مكعب سرعة مغناطيسي 3×3',
      hi: 'मैग्नेटिक 3×3 स्पीड क्यूब पहेली',
      ru: 'Магнитный скоростной куб 3×3',
      zh: '三阶磁力竞速魔方',
      ja: '3×3 競技用マグネットキューブ',
    },
    noteByLang: {
      en: 'Top-selling tactile puzzle for algorithmic pattern memory and quick spatial resets.',
      es: 'Superventas táctil ideal para entrenar patrones algorítmicos y agilidad visual.',
      fr: 'Best-seller tactile pour entraîner la mémoire de motifs et la rapidité.',
      de: 'Bestseller für algorithmisches Mustertraining und schnelle Hand-Auge-Logik.',
      pt: 'Best-seller tátil para treinar padrões algorítmicos e agilidade espacial.',
      ar: 'لغز لمسي شائع لتدريب الذاكرة الخوارزمية والأنماط المكانية.',
      hi: 'पैटर्न मेमोरी और त्वरित स्थानिक तर्क अभ्यास के लिए लोकप्रिय पहेली।',
      ru: 'Популярная головоломка для тренировки алгоритмического мышления.',
      zh: '热门手感益智魔方，适合训练规律记忆与空间推理。',
      ja: '手順暗記と空間認識を鍛える定番スピードキューブ。',
    },
  },
  {
    id: 'magnetic-chess-set',
    imageSrc: '/src/assets/images/product_chess_boardgame_1795879029146.jpg',
    approxPriceEur: '26,90 €',
    amazonQuery: 'ajedrez madera plegable magnetico',
    categoryByLang: {
      en: 'Strategy Board',
      es: 'Juego de mesa',
      fr: 'Jeu de stratégie',
      de: 'Strategiespiel',
      pt: 'Jogo de tabuleiro',
      ar: 'لوح استراتيجي',
      hi: 'रणनीति बोर्ड गेम',
      ru: 'Настольная стратегия',
      zh: '桌面策略棋盘',
      ja: '戦略ボードゲーム',
    },
    titleByLang: {
      en: 'Folding Wooden Magnetic Chess Set',
      es: 'Ajedrez de madera plegable magnético',
      fr: 'Échiquier en bois pliable magnétique',
      de: 'Klappbares Holz-Schachspiel magnetisch',
      pt: 'Xadrez de madeira dobrável magnético',
      ar: 'طقم شطرنج خشبي مغناطيسي قابل للطي',
      hi: 'फोल्डिंग लकड़ी का मैग्नेटिक शतरंज सेट',
      ru: 'Складные деревянные магнитные шахматы',
      zh: '折叠木质磁性国际象棋',
      ja: '折りたたみ式木製マグネットチェス',
    },
    noteByLang: {
      en: 'Classic head-to-head deduction board for friends, travel, and multi-step calculation.',
      es: 'Clásico de deducción cara a cara para retar a amigos y entrenar cálculo de variantes.',
      fr: 'Classique de déduction à deux pour travailler le calcul de variantes.',
      de: 'Klassisches Duell-Brett für Freunde und mehrstufiges Vorausrechnen.',
      pt: 'Clássico de dedução mano a mano para desafiar amigos em casa ou viagem.',
      ar: 'لعبة استنتاج ثنائية كلاسيكية لتحدي الأصدقاء وحساب الخطوات.',
      hi: 'दोस्तों के साथ आमने-सामने तर्क और गणना अभ्यास का क्लासिक सेट।',
      ru: 'Классическая игра для расчёта вариантов и дружеских дуэлей.',
      zh: '适合朋友对弈与多步推演训练的经典便携棋盘。',
      ja: '友人との対局や先読み計算を鍛える木製チェスセット。',
    },
  },
  {
    id: 'digital-study-timer',
    imageSrc: '/src/assets/images/product_timer_desk_1795879027996.jpg',
    approxPriceEur: '12,95 €',
    amazonQuery: 'temporizador digital magnetico estudio cocina',
    categoryByLang: {
      en: 'Focus Timer',
      es: 'Cronómetro de estudio',
      fr: 'Minuteur d’étude',
      de: 'Lern-Timer',
      pt: 'Temporizador de foco',
      ar: 'مؤقت تركيز',
      hi: 'फ़ोकस टाइमर',
      ru: 'Таймер для занятий',
      zh: '桌面计时器',
      ja: '学習用タイマー',
    },
    titleByLang: {
      en: 'Digital Magnetic Study & Sprint Timer',
      es: 'Temporizador digital magnético de estudio',
      fr: 'Minuteur numérique magnétique de bureau',
      de: 'Digitaler Magnet-Timer für Lern-Sprints',
      pt: 'Temporizador digital magnético de mesa',
      ar: 'مؤقت رقمي مغناطيسي للمذاكرة والسرعة',
      hi: 'डिजिटल मैग्नेटिक स्टडी और स्प्रिंट टाइमर',
      ru: 'Цифровой магнитный таймер для спринтов',
      zh: '磁吸数字学习倒计时器',
      ja: 'マグネット式デジタル学習タイマー',
    },
    noteByLang: {
      en: 'High-contrast desk stopwatch for timed mental math sprints without phone distractions.',
      es: 'Cronómetro de escritorio de alto contraste para rondas cronometradas sin distracciones.',
      fr: 'Chronomètre lisible pour séries chronométrées sans téléphone.',
      de: 'Kontrastreicher Schreibtisch-Timer für Rechensprints ohne Smartphone-Ablenkung.',
      pt: 'Cronómetro de mesa de alto contraste para treinos rápidos sem distrações.',
      ar: 'ساعة توقيت واضحة لجلسات الحساب السريع دون تشتيت الهاتف.',
      hi: 'बिना फ़ोन ध्यान भटके समयबद्ध मानसिक गणित अभ्यास के लिए स्पष्ट टाइमर।',
      ru: 'Контрастный настольный таймер для тренировок на время без телефона.',
      zh: '高对比度大屏计时器，远离手机干扰完成限时心算训练。',
      ja: 'スマホを見ずにタイムアタック練習ができる高視認性タイマー。',
    },
  },
  {
    id: 'logic-math-puzzle-book',
    imageSrc: '/src/assets/images/product_puzzle_book_1795879029337.jpg',
    approxPriceEur: '17,50 €',
    amazonQuery: 'libro acertijos matematicos logica ingenio',
    categoryByLang: {
      en: 'Puzzle Book',
      es: 'Libro de enigmas',
      fr: 'Livre d’énigmes',
      de: 'Rätselbuch',
      pt: 'Livro de enigmas',
      ar: 'كتاب ألغاز',
      hi: 'पहेली पुस्तक',
      ru: 'Сборник задач',
      zh: '逻辑谜题书',
      ja: 'パズル書籍',
    },
    titleByLang: {
      en: 'Math & Logic Brain Teasers Collection',
      es: 'Libro de acertijos lógicos y enigmas matemáticos',
      fr: 'Recueil d’énigmes logiques et mathématiques',
      de: 'Buch mit Logikrätseln & Mathe-Knobeleien',
      pt: 'Livro de enigmas lógicos e desafios matemáticos',
      ar: 'مجموعة ألغاز الرياضيات والمنطق',
      hi: 'गणित और तर्क पहेलियों का संग्रह',
      ru: 'Сборник логических и математических головоломок',
      zh: '数学与逻辑思维谜题精选集',
      ja: '数学・論理パズル問題集',
    },
    noteByLang: {
      en: 'Paper-and-pencil brain teasers, number sequences, and lateral deduction challenges.',
      es: 'Enigmas de papel y lápiz, sucesiones numéricas y retos de ingenio sin pantallas.',
      fr: 'Énigmes papier-crayon, suites numériques et déduction latérale.',
      de: 'Papier-und-Bleistift-Rätsel, Zahlenfolgen und knifflige Denksportaufgaben.',
      pt: 'Desafios em papel, sequências numéricas e raciocínio lógico offline.',
      ar: 'ألغاز ورقية ومتتاليات عددية وتحديات تفكير جانبي بعيداً عن الشاشات.',
      hi: 'बिना स्क्रीन कागज़-पेंसिल पर संख्या अनुक्रम और तर्क पहेलियों का अभ्यास।',
      ru: 'Бумажные головоломки, числовые ряды и задачи на нестандартную логику.',
      zh: '离线纸笔思维训练，涵盖数列规律与逻辑推理经典谜题。',
      ja: '紙とペンでじっくり解ける数列・論理思考トレーニング本。',
    },
  },
];
