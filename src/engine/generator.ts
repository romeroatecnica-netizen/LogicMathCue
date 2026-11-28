import type {
  ChallengeCategory,
  Difficulty,
  GameMode,
  GeneratedChallengeItem,
  LangCode,
  RoundLength,
} from '../types/game';
import { mulberry32, randInt, shuffleWithRng } from './prng';
import { LOGIC_RIDDLE_BANK } from './riddleBank';

type TemplateText = {
  prompt: string;
  hint: string;
  explanation: string;
};

function makeNumericOptions(correct: number, rng: () => number, stepHint = 2): { options: string[]; correctIndex: number } {
  const candidates = new Set<number>([correct]);
  const offsets = shuffleWithRng([-10, -stepHint * 2, -stepHint, -1, 1, stepHint, stepHint * 2, 10, 12, -12], rng);

  for (const off of offsets) {
    if (candidates.size >= 4) break;
    const val = correct + off;
    if (val > 0 && val !== correct) {
      candidates.add(val);
    }
  }

  let fallback = 1;
  while (candidates.size < 4) {
    const val = correct + fallback;
    if (!candidates.has(val)) candidates.add(val);
    fallback++;
  }

  const ordered = shuffleWithRng(Array.from(candidates), rng);
  return {
    options: ordered.map(String),
    correctIndex: ordered.indexOf(correct),
  };
}

function getMentalChainText(lang: LangCode, a: number, b: number, c: number, d: number, ans: number): TemplateText {
  const mid1 = a * b;
  const mid2 = mid1 + c;
  switch (lang) {
    case 'es':
      return {
        prompt: `Cálculo en cadena: empieza en ${a}, multiplica por ${b}, suma ${c} y divide entre ${d}. ¿Cuál es el resultado?`,
        hint: `Resuelve por pasos: primero ${a} × ${b} = ${mid1}, luego suma ${c}.`,
        explanation: `${a} × ${b} = ${mid1}; ${mid1} + ${c} = ${mid2}; ${mid2} ÷ ${d} = ${ans}.`,
      };
    case 'fr':
      return {
        prompt: `Calcul en chaîne : partez de ${a}, multipliez par ${b}, ajoutez ${c}, puis divisez par ${d}. Quel est le résultat ?`,
        hint: `Procédez par étapes : ${a} × ${b} = ${mid1}, puis ajoutez ${c}.`,
        explanation: `${a} × ${b} = ${mid1} ; ${mid1} + ${c} = ${mid2} ; ${mid2} ÷ ${d} = ${ans}.`,
      };
    case 'de':
      return {
        prompt: `Kettenrechnen: Starte bei ${a}, multipliziere mit ${b}, addiere ${c} und teile durch ${d}. Wie lautet das Ergebnis?`,
        hint: `Schrittweise: erst ${a} × ${b} = ${mid1}, dann + ${c}.`,
        explanation: `${a} × ${b} = ${mid1}; ${mid1} + ${c} = ${mid2}; ${mid2} ÷ ${d} = ${ans}.`,
      };
    case 'pt':
      return {
        prompt: `Cálculo em cadeia: comece em ${a}, multiplique por ${b}, some ${c} e divida por ${d}. Qual é o resultado?`,
        hint: `Faça por etapas: primeiro ${a} × ${b} = ${mid1} e depois some ${c}.`,
        explanation: `${a} × ${b} = ${mid1}; ${mid1} + ${c} = ${mid2}; ${mid2} ÷ ${d} = ${ans}.`,
      };
    case 'ar':
      return {
        prompt: `حساب متسلسل: ابدأ بالرقم ${a}، اضرب في ${b}، أضف ${c}، ثم اقسم على ${d}. ما الناتج؟`,
        hint: `احسب خطوة بخطوة: ${a} × ${b} = ${mid1} ثم أضف ${c}.`,
        explanation: `${a} × ${b} = ${mid1}؛ ${mid1} + ${c} = ${mid2}؛ ${mid2} ÷ ${d} = ${ans}.`,
      };
    case 'hi':
      return {
        prompt: `श्रृंखला गणना: ${a} से शुरू करें, ${b} से गुणा करें, ${c} जोड़ें, फिर ${d} से भाग दें। उत्तर क्या है?`,
        hint: `क्रम से करें: पहले ${a} × ${b} = ${mid1}, फिर ${c} जोड़ें।`,
        explanation: `${a} × ${b} = ${mid1}; ${mid1} + ${c} = ${mid2}; ${mid2} ÷ ${d} = ${ans}।`,
      };
    case 'ru':
      return {
        prompt: `Цепочка вычислений: начните с ${a}, умножьте на ${b}, прибавьте ${c} и разделите на ${d}. Что получится?`,
        hint: `Считайте по шагам: сначала ${a} × ${b} = ${mid1}, затем + ${c}.`,
        explanation: `${a} × ${b} = ${mid1}; ${mid1} + ${c} = ${mid2}; ${mid2} ÷ ${d} = ${ans}.`,
      };
    case 'zh':
      return {
        prompt: `连环心算：从 ${a} 开始，乘以 ${b}，加上 ${c}，再除以 ${d}，结果是多少？`,
        hint: `分步计算：先算 ${a} × ${b} = ${mid1}，再加上 ${c}。`,
        explanation: `${a} × ${b} = ${mid1}；${mid1} + ${c} = ${mid2}；${mid2} ÷ ${d} = ${ans}。`,
      };
    case 'ja':
      return {
        prompt: `連続暗算：${a} から始めて、×${b}、+${c}、÷${d} を計算すると答えはいくつですか？`,
        hint: `順番に計算します：まず ${a} × ${b} = ${mid1}、次に +${c}。`,
        explanation: `${a} × ${b} = ${mid1}、${mid1} + ${c} = ${mid2}、${mid2} ÷ ${d} = ${ans}。`,
      };
    default:
      return {
        prompt: `Mental chain: start at ${a}, multiply by ${b}, add ${c}, then divide by ${d}. What is the result?`,
        hint: `Break it down: first ${a} × ${b} = ${mid1}, then add ${c}.`,
        explanation: `${a} × ${b} = ${mid1}; ${mid1} + ${c} = ${mid2}; ${mid2} ÷ ${d} = ${ans}.`,
      };
  }
}

function getPercentText(lang: LangCode, pct: number, base: number, ans: number): TemplateText {
  const tenPct = base / 10;
  switch (lang) {
    case 'es':
      return {
        prompt: `Calcula mentalmente: ¿cuánto es el ${pct}% de ${base}?`,
        hint: `Saca primero el 10% (${tenPct}) y el 5% (${tenPct / 2}) para combinarlos.`,
        explanation: `10% de ${base} = ${tenPct}; por tanto ${pct}% de ${base} = ${ans}.`,
      };
    case 'fr':
      return {
        prompt: `Calcul mental : combien font ${pct}% de ${base} ?`,
        hint: `Calculez d’abord 10% (${tenPct}) et 5% (${tenPct / 2}), puis combinez-les.`,
        explanation: `10% de ${base} = ${tenPct} ; donc ${pct}% de ${base} = ${ans}.`,
      };
    case 'de':
      return {
        prompt: `Kopfrechnen: Wie viel sind ${pct}% von ${base}?`,
        hint: `Berechne zuerst 10% (${tenPct}) und 5% (${tenPct / 2}) als Bausteine.`,
        explanation: `10% von ${base} = ${tenPct}; somit sind ${pct}% von ${base} = ${ans}.`,
      };
    case 'pt':
      return {
        prompt: `Cálculo mental: quanto é ${pct}% de ${base}?`,
        hint: `Calcule primeiro 10% (${tenPct}) e 5% (${tenPct / 2}) para somar rápido.`,
        explanation: `10% de ${base} = ${tenPct}; logo ${pct}% de ${base} = ${ans}.`,
      };
    case 'ar':
      return {
        prompt: `حساب ذهني: كم يساوي ${pct}% من ${base}؟`,
        hint: `احسب 10% أولاً (${tenPct}) و5% (${tenPct / 2}) ثم اجمعهما.`,
        explanation: `10% من ${base} = ${tenPct}؛ وبذلك ${pct}% من ${base} = ${ans}.`,
      };
    case 'hi':
      return {
        prompt: `मानसिक गणित: ${base} का ${pct}% कितना होता है?`,
        hint: `पहले 10% (${tenPct}) और 5% (${tenPct / 2}) निकालकर जोड़ें।`,
        explanation: `${base} का 10% = ${tenPct}; इसलिए ${pct}% = ${ans}।`,
      };
    case 'ru':
      return {
        prompt: `Устный счёт: сколько составляет ${pct}% от ${base}?`,
        hint: `Найдите сначала 10% (${tenPct}) и 5% (${tenPct / 2}), затем сложите части.`,
        explanation: `10% от ${base} = ${tenPct}, значит ${pct}% от ${base} = ${ans}.`,
      };
    case 'zh':
      return {
        prompt: `心算百分比：${base} 的 ${pct}% 是多少？`,
        hint: `先算出 10%（${tenPct}）和 5%（${tenPct / 2}），再组合相加。`,
        explanation: `${base} 的 10% 是 ${tenPct}，因此 ${pct}% 等于 ${ans}。`,
      };
    case 'ja':
      return {
        prompt: `暗算パーセント：${base} の ${pct}% はいくつですか？`,
        hint: `まず 10%（${tenPct}）と 5%（${tenPct / 2}）を出して組み合わせます。`,
        explanation: `${base} の 10% は ${tenPct} なので、${pct}% は ${ans} です。`,
      };
    default:
      return {
        prompt: `Mental math: what is ${pct}% of ${base}?`,
        hint: `Find 10% (${tenPct}) and 5% (${tenPct / 2}) first, then combine them.`,
        explanation: `10% of ${base} is ${tenPct}, so ${pct}% of ${base} = ${ans}.`,
      };
  }
}

function getDiffSquaresText(lang: LangCode, x: number, y: number, ans: number): TemplateText {
  const diff = x - y;
  const sum = x + y;
  switch (lang) {
    case 'es':
      return {
        prompt: `Truco rápido: calcula ${x}² − ${y}² sin hacer los cuadrados por separado.`,
        hint: `Usa la identidad (${x} − ${y}) × (${x} + ${y}).`,
        explanation: `${x}² − ${y}² = (${x} − ${y}) × (${x} + ${y}) = ${diff} × ${sum} = ${ans}.`,
      };
    case 'fr':
      return {
        prompt: `Astuce rapide : calculez ${x}² − ${y}² sans calculer chaque carré séparément.`,
        hint: `Utilisez l’identité (${x} − ${y}) × (${x} + ${y}).`,
        explanation: `${x}² − ${y}² = (${x} − ${y}) × (${x} + ${y}) = ${diff} × ${sum} = ${ans}.`,
      };
    case 'de':
      return {
        prompt: `Rechentrick: Berechne ${x}² − ${y}² im Kopf.`,
        hint: `Nutze die binomische Formel (${x} − ${y}) × (${x} + ${y}).`,
        explanation: `${x}² − ${y}² = ${diff} × ${sum} = ${ans}.`,
      };
    case 'pt':
      return {
        prompt: `Atalho mental: calcule ${x}² − ${y}² sem fazer os quadrados um a um.`,
        hint: `Use a identidade (${x} − ${y}) × (${x} + ${y}).`,
        explanation: `${x}² − ${y}² = ${diff} × ${sum} = ${ans}.`,
      };
    case 'ar':
      return {
        prompt: `حيلة ذهنية سريعة: احسب ${x}² − ${y}² دون حساب كل مربع على حدة.`,
        hint: `استخدم الفرق بين مربعين: (${x} − ${y}) × (${x} + ${y}).`,
        explanation: `${x}² − ${y}² = ${diff} × ${sum} = ${ans}.`,
      };
    case 'hi':
      return {
        prompt: `तेज़ ट्रिक: अलग-अलग वर्ग किए बिना ${x}² − ${y}² का मान निकालें।`,
        hint: `सूत्र उपयोग करें: (${x} − ${y}) × (${x} + ${y})।`,
        explanation: `${x}² − ${y}² = ${diff} × ${sum} = ${ans}।`,
      };
    case 'ru':
      return {
        prompt: `Быстрый приём: вычислите ${x}² − ${y}² в уме.`,
        hint: `Примените разность квадратов: (${x} − ${y}) × (${x} + ${y}).`,
        explanation: `${x}² − ${y}² = ${diff} × ${sum} = ${ans}.`,
      };
    case 'zh':
      return {
        prompt: `巧算平方差：不用分别平方，直接心算 ${x}² − ${y}²。`,
        hint: `利用平方差公式：(${x} − ${y}) × (${x} + ${y})。`,
        explanation: `${x}² − ${y}² = ${diff} × ${sum} = ${ans}。`,
      };
    case 'ja':
      return {
        prompt: `暗算テクニック：${x}² − ${y}² を素早く計算してください。`,
        hint: `因数分解の公式 (${x} − ${y}) × (${x} + ${y}) を使います。`,
        explanation: `${x}² − ${y}² = ${diff} × ${sum} = ${ans}。`,
      };
    default:
      return {
        prompt: `Fast shortcut: compute ${x}² − ${y}² mentally.`,
        hint: `Use the difference of squares identity: (${x} − ${y}) × (${x} + ${y}).`,
        explanation: `${x}² − ${y}² = (${x} − ${y}) × (${x} + ${y}) = ${diff} × ${sum} = ${ans}.`,
      };
  }
}

function getRatioText(lang: LangCode, n: number, totalN: number, m: number, unit: number, ans: number): TemplateText {
  switch (lang) {
    case 'es':
      return {
        prompt: `Si ${n} entradas cuestan ${totalN} € al mismo precio unitario, ¿cuánto cuestan ${m} entradas?`,
        hint: `Halla primero el precio de 1 entrada (${totalN} ÷ ${n}).`,
        explanation: `Cada entrada vale ${totalN} ÷ ${n} = ${unit} €; así que ${m} × ${unit} = ${ans} €.`,
      };
    case 'fr':
      return {
        prompt: `Si ${n} billets coûtent ${totalN} € au même tarif, combien coûtent ${m} billets ?`,
        hint: `Trouvez d’abord le prix d’un billet (${totalN} ÷ ${n}).`,
        explanation: `1 billet = ${unit} € ; donc ${m} × ${unit} = ${ans} €.`,
      };
    case 'de':
      return {
        prompt: `Wenn ${n} Tickets zum gleichen Stückpreis ${totalN} € kosten, wie viel kosten ${m} Tickets?`,
        hint: `Berechne zuerst den Preis pro Ticket (${totalN} ÷ ${n}).`,
        explanation: `Ein Ticket kostet ${unit} €; ${m} Tickets kosten ${m} × ${unit} = ${ans} €.`,
      };
    case 'pt':
      return {
        prompt: `Se ${n} bilhetes custam ${totalN} € ao mesmo preço unitário, quanto custam ${m} bilhetes?`,
        hint: `Descubra primeiro o preço de 1 bilhete (${totalN} ÷ ${n}).`,
        explanation: `Cada bilhete custa ${unit} €; logo ${m} × ${unit} = ${ans} €.`,
      };
    case 'ar':
      return {
        prompt: `إذا كانت تكلفة ${n} تذاكر هي ${totalN} بالسعر نفسه، فكم تكلف ${m} تذاكر؟`,
        hint: `احسب سعر التذكرة الواحدة أولاً (${totalN} ÷ ${n}).`,
        explanation: `سعر الواحدة = ${unit}؛ إذن ${m} × ${unit} = ${ans}.`,
      };
    case 'hi':
      return {
        prompt: `यदि समान दर पर ${n} टिकटों की कीमत ${totalN} है, तो ${m} टिकटों की कीमत कितनी होगी?`,
        hint: `पहले 1 टिकट की कीमत (${totalN} ÷ ${n}) निकालें।`,
        explanation: `1 टिकट = ${unit}; इसलिए ${m} × ${unit} = ${ans}।`,
      };
    case 'ru':
      return {
        prompt: `Если ${n} билетов стоят ${totalN} по одинаковой цене, сколько стоят ${m} билетов?`,
        hint: `Сначала найдите цену одного билета (${totalN} ÷ ${n}).`,
        explanation: `Один билет стоит ${unit}; значит ${m} × ${unit} = ${ans}.`,
      };
    case 'zh':
      return {
        prompt: `如果按相同单价，${n} 张门票共 ${totalN} 元，那么 ${m} 张门票需要多少钱？`,
        hint: `先算出 1 张门票的单价（${totalN} ÷ ${n}）。`,
        explanation: `单价为 ${unit} 元，因此 ${m} × ${unit} = ${ans} 元。`,
      };
    case 'ja':
      return {
        prompt: `同じ単価で ${n} 枚のチケットが合計 ${totalN} 円のとき、${m} 枚ではいくらになりますか？`,
        hint: `まず1枚あたりの価格（${totalN} ÷ ${n}）を求めます。`,
        explanation: `1枚 ${unit} 円なので、${m} × ${unit} = ${ans} 円です。`,
      };
    default:
      return {
        prompt: `If ${n} passes cost ${totalN} at a constant unit price, how much do ${m} passes cost?`,
        hint: `Find the price of 1 pass first (${totalN} ÷ ${n}).`,
        explanation: `Each pass costs ${unit}; therefore ${m} × ${unit} = ${ans}.`,
      };
  }
}

function getMultiStepAreaText(lang: LangCode, a: number, b: number, c: number, ans: number): TemplateText {
  const prod = a * b;
  switch (lang) {
    case 'es':
      return {
        prompt: `Calcula mentalmente: (${a} × ${b}) + ${c} = ?`,
        hint: `Descompón ${b} en decenas y unidades para multiplicar rápido por ${a}.`,
        explanation: `${a} × ${b} = ${prod}, y ${prod} + ${c} = ${ans}.`,
      };
    case 'fr':
      return {
        prompt: `Calculez mentalement : (${a} × ${b}) + ${c} = ?`,
        hint: `Décomposez ${b} en dizaines et unités pour multiplier plus vite par ${a}.`,
        explanation: `${a} × ${b} = ${prod}, puis ${prod} + ${c} = ${ans}.`,
      };
    case 'de':
      return {
        prompt: `Kopfrechnen: (${a} × ${b}) + ${c} = ?`,
        hint: `Zerlege ${b} in Zehner und Einer, um schnell mit ${a} zu multiplizieren.`,
        explanation: `${a} × ${b} = ${prod}, und ${prod} + ${c} = ${ans}.`,
      };
    case 'pt':
      return {
        prompt: `Calcule de cabeça: (${a} × ${b}) + ${c} = ?`,
        hint: `Decomponha ${b} em dezenas e unidades para multiplicar por ${a}.`,
        explanation: `${a} × ${b} = ${prod}, e ${prod} + ${c} = ${ans}.`,
      };
    case 'ar':
      return {
        prompt: `احسب ذهنياً: (${a} × ${b}) + ${c} = ؟`,
        hint: `قسّم ${b} إلى عشرات وآحاد لتسريع الضرب في ${a}.`,
        explanation: `${a} × ${b} = ${prod}، ثم ${prod} + ${c} = ${ans}.`,
      };
    case 'hi':
      return {
        prompt: `मन में हल करें: (${a} × ${b}) + ${c} = ?`,
        hint: `गुणा आसान करने के लिए ${b} को दहाई और इकाई में तोड़ें।`,
        explanation: `${a} × ${b} = ${prod}, और ${prod} + ${c} = ${ans}।`,
      };
    case 'ru':
      return {
        prompt: `Посчитайте в уме: (${a} × ${b}) + ${c} = ?`,
        hint: `Разложите ${b} на десятки и единицы для быстрого умножения на ${a}.`,
        explanation: `${a} × ${b} = ${prod}, а ${prod} + ${c} = ${ans}.`,
      };
    case 'zh':
      return {
        prompt: `快速心算：(${a} × ${b}) + ${c} = ?`,
        hint: `把 ${b} 拆成整十和个位分别乘 ${a}。`,
        explanation: `${a} × ${b} = ${prod}，加上 ${c} 等于 ${ans}。`,
      };
    case 'ja':
      return {
        prompt: `暗算問題：(${a} × ${b}) + ${c} = ?`,
        hint: `${b} を十の位と一の位に分けて ${a} を掛けると速く計算できます。`,
        explanation: `${a} × ${b} = ${prod}、それに ${c} を足して ${ans} です。`,
      };
    default:
      return {
        prompt: `Mental calculation: (${a} × ${b}) + ${c} = ?`,
        hint: `Split ${b} into tens and ones to multiply by ${a} quickly.`,
        explanation: `${a} × ${b} = ${prod}, and ${prod} + ${c} = ${ans}.`,
      };
  }
}

function getSequenceText(lang: LangCode, seq: number[], ruleDesc: Record<LangCode, string>, ans: number): TemplateText {
  const shown = seq.join(', ');
  switch (lang) {
    case 'es':
      return {
        prompt: `¿Qué número completa la sucesión? ${shown}, ?`,
        hint: `Observa cómo cambian las diferencias entre términos consecutivos.`,
        explanation: `${ruleDesc.es} → el siguiente término es ${ans}.`,
      };
    case 'fr':
      return {
        prompt: `Quel nombre complète la suite ? ${shown}, ?`,
        hint: `Observez comment évolue l’écart entre deux termes consécutifs.`,
        explanation: `${ruleDesc.fr} → le terme suivant est ${ans}.`,
      };
    case 'de':
      return {
        prompt: `Welche Zahl setzt die Zahlenfolge fort? ${shown}, ?`,
        hint: `Untersuche, wie sich die Abstände zwischen den Zahlen verändern.`,
        explanation: `${ruleDesc.de} → die nächste Zahl ist ${ans}.`,
      };
    case 'pt':
      return {
        prompt: `Que número completa a sequência? ${shown}, ?`,
        hint: `Observe a variação das diferenças entre números consecutivos.`,
        explanation: `${ruleDesc.pt} → o próximo termo é ${ans}.`,
      };
    case 'ar':
      return {
        prompt: `ما الرقم الذي يكمل المتتالية؟ ${shown}، ؟`,
        hint: `راقب الفروق بين كل رقمين متتاليين واكتشف النمط.`,
        explanation: `${ruleDesc.ar} ← الحد التالي هو ${ans}.`,
      };
    case 'hi':
      return {
        prompt: `इस अनुक्रम को कौन-सी संख्या पूरा करती है? ${shown}, ?`,
        hint: `लगातार संख्याओं के बीच के अंतर के पैटर्न को देखें।`,
        explanation: `${ruleDesc.hi} → अगली संख्या ${ans} है।`,
      };
    case 'ru':
      return {
        prompt: `Какое число продолжает последовательность? ${shown}, ?`,
        hint: `Посмотрите, как изменяются разности между соседними числами.`,
        explanation: `${ruleDesc.ru} → следующее число ${ans}.`,
      };
    case 'zh':
      return {
        prompt: `哪个数字接在数列后面？ ${shown}, ?`,
        hint: `观察相邻两项之间的差值变化规律。`,
        explanation: `${ruleDesc.zh} → 下一项是 ${ans}。`,
      };
    case 'ja':
      return {
        prompt: `次の数列の「?」に入る数は何ですか？ ${shown}, ?`,
        hint: `隣り合う数字の差がどう変化しているか見てみましょう。`,
        explanation: `${ruleDesc.ja} → 次の数は ${ans} です。`,
      };
    default:
      return {
        prompt: `Which number completes the sequence? ${shown}, ?`,
        hint: `Look at how the differences between consecutive terms change.`,
        explanation: `${ruleDesc.en} → the next number is ${ans}.`,
      };
  }
}

function getSymbolPuzzleText(lang: LangCode, a: number, b: number, ans: number): TemplateText {
  const sumA = a + a;
  const prodAB = a * b;
  switch (lang) {
    case 'es':
      return {
        prompt: `Acertijo algebraico: si ▲ + ▲ = ${sumA} y ▲ × ● = ${prodAB}, ¿cuánto vale ● + ▲?`,
        hint: `Obtén primero el valor de ▲ dividiendo ${sumA} entre 2.`,
        explanation: `▲ = ${a}, luego ● = ${prodAB} ÷ ${a} = ${b}. Así que ● + ▲ = ${b} + ${a} = ${ans}.`,
      };
    case 'fr':
      return {
        prompt: `Énigme symbolique : si ▲ + ▲ = ${sumA} et ▲ × ● = ${prodAB}, combien vaut ● + ▲ ?`,
        hint: `Trouvez d’abord ▲ en divisant ${sumA} par 2.`,
        explanation: `▲ = ${a}, donc ● = ${b}, et ● + ▲ = ${ans}.`,
      };
    case 'de':
      return {
        prompt: `Symbolrätsel: Wenn ▲ + ▲ = ${sumA} und ▲ × ● = ${prodAB}, wie viel ist ● + ▲?`,
        hint: `Bestimme zuerst ▲, indem du ${sumA} halbierst.`,
        explanation: `▲ = ${a}, also ● = ${b}. Damit gilt ● + ▲ = ${ans}.`,
      };
    case 'pt':
      return {
        prompt: `Enigma de símbolos: se ▲ + ▲ = ${sumA} e ▲ × ● = ${prodAB}, quanto vale ● + ▲?`,
        hint: `Ache primeiro ▲ dividindo ${sumA} por 2.`,
        explanation: `▲ = ${a} e ● = ${b}, logo ● + ▲ = ${ans}.`,
      };
    case 'ar':
      return {
        prompt: `لغز الرموز: إذا كان ▲ + ▲ = ${sumA} و ▲ × ● = ${prodAB}، فكم يساوي ● + ▲؟`,
        hint: `أوجد قيمة ▲ أولاً بقسمة ${sumA} على 2.`,
        explanation: `▲ = ${a} و ● = ${b}، إذن ● + ▲ = ${ans}.`,
      };
    case 'hi':
      return {
        prompt: `प्रतीक पहेली: यदि ▲ + ▲ = ${sumA} और ▲ × ● = ${prodAB}, तो ● + ▲ का मान क्या है?`,
        hint: `पहले ${sumA} को 2 से भाग देकर ▲ निकालें।`,
        explanation: `▲ = ${a} और ● = ${b}, इसलिए ● + ▲ = ${ans}।`,
      };
    case 'ru':
      return {
        prompt: `Символьная загадка: если ▲ + ▲ = ${sumA} и ▲ × ● = ${prodAB}, чему равно ● + ▲?`,
        hint: `Сначала найдите ▲, разделив ${sumA} на 2.`,
        explanation: `▲ = ${a}, ● = ${b}, следовательно ● + ▲ = ${ans}.`,
      };
    case 'zh':
      return {
        prompt: `符号谜题：已知 ▲ + ▲ = ${sumA}，▲ × ● = ${prodAB}，求 ● + ▲ 的值。`,
        hint: `先把 ${sumA} 除以 2 求出 ▲。`,
        explanation: `▲ = ${a}，● = ${b}，所以 ● + ▲ = ${ans}。`,
      };
    case 'ja':
      return {
        prompt: `記号パズル：▲ + ▲ = ${sumA}、▲ × ● = ${prodAB} のとき、● + ▲ はいくつですか？`,
        hint: `まず ${sumA} を2で割って ▲ を求めます。`,
        explanation: `▲ = ${a}、● = ${b} なので、● + ▲ = ${ans} です。`,
      };
    default:
      return {
        prompt: `Symbol puzzle: if ▲ + ▲ = ${sumA} and ▲ × ● = ${prodAB}, what is ● + ▲?`,
        hint: `Find ▲ first by dividing ${sumA} by 2.`,
        explanation: `▲ = ${a}, so ● = ${prodAB} ÷ ${a} = ${b}, giving ● + ▲ = ${ans}.`,
      };
  }
}

function getMatrixPuzzleText(lang: LangCode, ans: number): TemplateText {
  switch (lang) {
    case 'es':
      return {
        prompt: 'Patrón en tabla 3×3: cada fila sigue la misma regla aritmética entre sus dos primeras columnas. ¿Qué número reemplaza al «?»?',
        hint: 'Multiplica las dos primeras columnas de cada fila y compara con la tercera.',
        explanation: `En cada fila, (Columna 1 × Columna 2) + Columna 1 = Columna 3 → el valor faltante es ${ans}.`,
      };
    case 'fr':
      return {
        prompt: 'Grille 3×3 : chaque ligne suit la même règle à partir des deux premières colonnes. Quel nombre remplace « ? » ?',
        hint: 'Multipliez les deux premières colonnes de chaque ligne puis ajustez.',
        explanation: `Dans chaque ligne, (Col 1 × Col 2) + Col 1 = Col 3 → la réponse est ${ans}.`,
      };
    case 'de':
      return {
        prompt: '3×3-Zahlenraster: Jede Zeile folgt derselben Regel aus den ersten beiden Spalten. Welche Zahl ersetzt das „?“?',
        hint: `Multipliziere die ersten beiden Spalten jeder Zeile und vergleiche mit der dritten.`,
        explanation: `In jeder Zeile gilt (Spalte 1 × Spalte 2) + Spalte 1 = Spalte 3 → Ergebnis ${ans}.`,
      };
    case 'pt':
      return {
        prompt: 'Grelha 3×3: cada linha segue a mesma regra a partir das duas primeiras colunas. Que número substitui o “?”?',
        hint: `Multiplique as duas primeiras colunas de cada linha e compare com a terceira.`,
        explanation: `Em cada linha, (Coluna 1 × Coluna 2) + Coluna 1 = Coluna 3 → ${ans}.`,
      };
    case 'ar':
      return {
        prompt: 'شبكة أرقام 3×3: كل صف يتبع القاعدة نفسها انطلاقاً من العمودين الأولين. ما الرقم مكان «؟»؟',
        hint: `اضرب العمود الأول في الثاني وقارن الناتج بالعمود الثالث.`,
        explanation: `في كل صف (العمود 1 × العمود 2) + العمود 1 = العمود 3 ← الجواب ${ans}.`,
      };
    case 'hi':
      return {
        prompt: '3×3 संख्या तालिका: प्रत्येक पंक्ति पहले दो स्तंभों से एक ही नियम का पालन करती है। “?” के स्थान पर क्या आएगा?',
        hint: `हर पंक्ति में पहले दो स्तंभों का गुणा करके तीसरे से तुलना करें।`,
        explanation: `हर पंक्ति में (स्तंभ 1 × स्तंभ 2) + स्तंभ 1 = स्तंभ 3 → उत्तर ${ans}।`,
      };
    case 'ru':
      return {
        prompt: 'Таблица 3×3: каждая строка подчиняется одному правилу на основе первых двух столбцов. Какое число заменит «?»?',
        hint: `Умножьте числа первых двух столбцов в каждой строке и сравните с третьим.`,
        explanation: `В каждой строке (Столбец 1 × Столбец 2) + Столбец 1 = Столбец 3 → ответ ${ans}.`,
      };
    case 'zh':
      return {
        prompt: '3×3 数字矩阵：每一行都遵循前两列推导出第三列的相同规律。“？”处应填几？',
        hint: `将每行前两列相乘，再看与第三列相差多少。`,
        explanation: `每行规律为（第1列 × 第2列）+ 第1列 = 第3列 → 答案是 ${ans}。`,
      };
    case 'ja':
      return {
        prompt: '3×3 数表パズル：各行は左の2列から同じ規則で3列目が決まります。「?」に入る数は？',
        hint: `各行の1列目と2列目を掛けて、3列目との差を比べてみましょう。`,
        explanation: `各行で（1列目 × 2列目）+ 1列目 = 3列目となるため、答えは ${ans} です。`,
      };
    default:
      return {
        prompt: '3×3 matrix puzzle: every row follows the same rule from its first two columns. Which number replaces “?”?',
        hint: `Multiply the first two columns in each row and compare with the third column.`,
        explanation: `Each row uses (Col 1 × Col 2) + Col 1 = Col 3, so the missing number is ${ans}.`,
      };
  }
}

function getHandshakeText(lang: LangCode, n: number, ans: number): TemplateText {
  switch (lang) {
    case 'es':
      return {
        prompt: `En una reunión de ${n} personas, cada participante saluda exactamente una vez con un apretón de manos a cada uno de los demás. ¿Cuántos saludos hay en total?`,
        hint: `Usa la fórmula n × (n − 1) ÷ 2 para no contar cada pareja dos veces.`,
        explanation: `${n} × ${n - 1} ÷ 2 = ${ans} saludos únicos.`,
      };
    case 'fr':
      return {
        prompt: `Dans un groupe de ${n} personnes, chacun serre la main à chaque autre personne exactement une fois. Combien de poignées de main sont échangées ?`,
        hint: `Utilisez n × (n − 1) ÷ 2 pour éviter de compter chaque paire deux fois.`,
        explanation: `${n} × ${n - 1} ÷ 2 = ${ans} poignées de main.`,
      };
    case 'de':
      return {
        prompt: `Bei einem Treffen von ${n} Personen schüttelt jede Person jeder anderen genau einmal die Hand. Wie viele Händedrücke gibt es insgesamt?`,
        hint: `Nutze n × (n − 1) ÷ 2, um Doppelzählungen zu vermeiden.`,
        explanation: `${n} × ${n - 1} ÷ 2 = ${ans} Händedrücke.`,
      };
    case 'pt':
      return {
        prompt: `Numa reunião de ${n} pessoas, cada uma cumprimenta todas as outras exatamente uma vez. Quantos apertos de mão ocorrem ao todo?`,
        hint: `Use n × (n − 1) ÷ 2 para não contar cada par duas vezes.`,
        explanation: `${n} × ${n - 1} ÷ 2 = ${ans} apertos de mão.`,
      };
    case 'ar':
      return {
        prompt: `في لقاء يضم ${n} أشخاص، يصافح كل شخص كل الآخرين مرة واحدة فقط. كم عدد المصافحات الإجمالي؟`,
        hint: `استخدم الصيغة n × (n − 1) ÷ 2 لتجنب عد كل مصافحة مرتين.`,
        explanation: `${n} × ${n - 1} ÷ 2 = ${ans} مصافحة.`,
      };
    case 'hi':
      return {
        prompt: `${n} लोगों की बैठक में हर व्यक्ति बाकी सभी से ठीक एक बार हाथ मिलाता है। कुल कितनी बार हाथ मिलाया जाएगा?`,
        hint: `सूत्र n × (n − 1) ÷ 2 का उपयोग करें ताकि एक जोड़ी दो बार न गिनी जाए।`,
        explanation: `${n} × ${n - 1} ÷ 2 = ${ans} बार।`,
      };
    case 'ru':
      return {
        prompt: `На встрече ${n} человек каждый обменялся рукопожатием с каждым ровно один раз. Сколько всего было рукопожатий?`,
        hint: `Примените формулу n × (n − 1) ÷ 2, чтобы не считать пары дважды.`,
        explanation: `${n} × ${n - 1} ÷ 2 = ${ans} рукопожатий.`,
      };
    case 'zh':
      return {
        prompt: `${n} 个人参加聚会，每两人之间正好握手一次。一共要握多少次手？`,
        hint: `使用组合公式 n × (n − 1) ÷ 2 避免重复计算。`,
        explanation: `${n} × ${n - 1} ÷ 2 = ${ans} 次握手。`,
      };
    case 'ja':
      return {
        prompt: `${n} 人の集まりで、全員が他の全員と1回ずつ握手します。握手は全部で何回ですか？`,
        hint: `重複を防ぐため n × (n − 1) ÷ 2 の公式を使います。`,
        explanation: `${n} × ${n - 1} ÷ 2 = ${ans} 回です。`,
      };
    default:
      return {
        prompt: `In a room of ${n} people, everyone shakes hands with each other person exactly once. How many handshakes happen in total?`,
        hint: `Use n × (n − 1) ÷ 2 so each pair is counted only once.`,
        explanation: `${n} × ${n - 1} ÷ 2 = ${ans} unique handshakes.`,
      };
  }
}

function getClockAngleText(lang: LangCode, hour: number, ans: number): TemplateText {
  switch (lang) {
    case 'es':
      return {
        prompt: `En un reloj analógico, ¿cuál es el ángulo menor (en grados) entre las agujas a las ${hour}:00 en punto?`,
        hint: `Cada hora en el dial equivale a 360° ÷ 12 = 30°.`,
        explanation: `A las ${hour}:00 hay ${hour > 6 ? 12 - hour : hour} espacios de 30° → ${ans}°.`,
      };
    case 'fr':
      return {
        prompt: `Sur une horloge analogique, quel est le plus petit angle (en degrés) entre les aiguilles à ${hour}h00 pile ?`,
        hint: `Chaque heure correspond à 360° ÷ 12 = 30°.`,
        explanation: `À ${hour}h00, l’écart est de ${hour > 6 ? 12 - hour : hour} × 30° = ${ans}°.`,
      };
    case 'de':
      return {
        prompt: `Welchen kleineren Winkel (in Grad) bilden die Zeiger einer analogen Uhr genau um ${hour}:00 Uhr?`,
        hint: `Jede Stunde entspricht 360° ÷ 12 = 30°.`,
        explanation: `Um ${hour}:00 Uhr beträgt der Abstand ${hour > 6 ? 12 - hour : hour} × 30° = ${ans}°.`,
      };
    case 'pt':
      return {
        prompt: `Num relógio analógico, qual é o menor ângulo (em graus) entre os ponteiros às ${hour}:00 em ponto?`,
        hint: `Cada hora no mostrador equivale a 360° ÷ 12 = 30°.`,
        explanation: `Às ${hour}:00 há ${hour > 6 ? 12 - hour : hour} intervalos de 30° = ${ans}°.`,
      };
    case 'ar':
      return {
        prompt: `في ساعة عقارب تقليدية، ما الزاوية الصغرى (بالدرجات) بين العقربين عند الساعة ${hour}:00 تماماً؟`,
        hint: `كل ساعة على قرص الساعة تساوي 360° ÷ 12 = 30°.`,
        explanation: `عند ${hour}:00 يكون الفارق ${hour > 6 ? 12 - hour : hour} × 30° = ${ans}°.`,
      };
    case 'hi':
      return {
        prompt: `सुइयों वाली घड़ी में ठीक ${hour}:00 बजे दोनों सुइयों के बीच छोटा कोण (डिग्री में) कितना होगा?`,
        hint: `घड़ी का प्रत्येक घंटा 360° ÷ 12 = 30° के बराबर होता है।`,
        explanation: `${hour}:00 बजे अंतर ${hour > 6 ? 12 - hour : hour} × 30° = ${ans}° होगा।`,
      };
    case 'ru':
      return {
        prompt: `Какой наименьший угол (в градусах) образуют стрелки аналоговых часов ровно в ${hour}:00?`,
        hint: `Одно часовое деление равно 360° ÷ 12 = 30°.`,
        explanation: `В ${hour}:00 между стрелками ${hour > 6 ? 12 - hour : hour} деления по 30° → ${ans}°.`,
      };
    case 'zh':
      return {
        prompt: `在传统指针时钟上，整点 ${hour}:00 时时针和分针之间的较小夹角是多少度？`,
        hint: `钟面上每 1 小时的刻度对应 360° ÷ 12 = 30°。`,
        explanation: `${hour}:00 时相隔 ${hour > 6 ? 12 - hour : hour} 格，每格 30°，共 ${ans}°。`,
      };
    case 'ja':
      return {
        prompt: `アナログ時計でちょうど ${hour}:00 のとき、長針と短針がつくる小さい方の角度は何度ですか？`,
        hint: `文字盤の1時間分は 360° ÷ 12 = 30° です。`,
        explanation: `${hour}:00 では ${hour > 6 ? 12 - hour : hour} 目盛り分 × 30° = ${ans}° です。`,
      };
    default:
      return {
        prompt: `On an analog clock, what is the smaller angle (in degrees) between the hands at exactly ${hour}:00?`,
        hint: `Each hour mark around the dial equals 360° ÷ 12 = 30°.`,
        explanation: `At ${hour}:00 there are ${hour > 6 ? 12 - hour : hour} gaps of 30°, giving ${ans}°.`,
      };
  }
}

function buildMentalItem(index: number, difficulty: Difficulty, lang: LangCode, rng: () => number): GeneratedChallengeItem {
  const variant = index % 5;

  if (variant === 0) {
    // Chain operation
    const d = randInt(rng, 2, difficulty === 'challenge' ? 6 : 4);
    const ans = randInt(rng, difficulty === 'challenge' ? 14 : 8, difficulty === 'challenge' ? 32 : 20);
    const targetMid = ans * d;
    const b = randInt(rng, 2, difficulty === 'challenge' ? 7 : 5);
    const a = randInt(rng, 4, Math.max(5, Math.floor((targetMid - 4) / b)));
    const c = targetMid - a * b;
    const text = getMentalChainText(lang, a, b, c, d, ans);
    const { options, correctIndex } = makeNumericOptions(ans, rng, 2);
    return {
      id: `mental-chain-${index}`,
      index,
      category: 'mental',
      prompt: text.prompt,
      options,
      correctIndex,
      numericAnswer: ans,
      hint: text.hint,
      explanation: text.explanation,
      svg: {
        kind: 'pipeline',
        start: String(a),
        steps: [`× ${b}`, `+ ${c}`, `÷ ${d}`],
        resultLabel: '?',
      },
    };
  }

  if (variant === 1) {
    // Exact integer percentage
    const pctChoices = difficulty === 'challenge' ? [15, 25, 35, 45, 65] : [10, 20, 25, 30, 40];
    const pct = pctChoices[randInt(rng, 0, pctChoices.length - 1)];
    const mult = randInt(rng, difficulty === 'challenge' ? 6 : 4, difficulty === 'challenge' ? 18 : 12);
    const base = mult * 20;
    const ans = (pct * base) / 100;
    const text = getPercentText(lang, pct, base, ans);
    const { options, correctIndex } = makeNumericOptions(ans, rng, 5);
    return {
      id: `mental-pct-${index}`,
      index,
      category: 'mental',
      prompt: text.prompt,
      options,
      correctIndex,
      numericAnswer: ans,
      hint: text.hint,
      explanation: text.explanation,
      svg: {
        kind: 'proportion_bars',
        topLabel: '100%',
        topValue: String(base),
        bottomLabel: `${pct}%`,
        bottomValue: '?',
        ratioPercent: pct,
      },
    };
  }

  if (variant === 2) {
    // Difference of squares or multi-step
    if (difficulty === 'challenge') {
      const y = randInt(rng, 14, 29);
      const diff = randInt(rng, 2, 4);
      const x = y + diff;
      const ans = x * x - y * y;
      const text = getDiffSquaresText(lang, x, y, ans);
      const { options, correctIndex } = makeNumericOptions(ans, rng, 4);
      return {
        id: `mental-diffsq-${index}`,
        index,
        category: 'mental',
        prompt: text.prompt,
        options,
        correctIndex,
        numericAnswer: ans,
        hint: text.hint,
        explanation: text.explanation,
        svg: {
          kind: 'equation_balance',
          leftTerms: [`${x}²`, `${y}²`],
          operator: '−',
          rightValue: '?',
        },
      };
    }
    const a = randInt(rng, 6, 12);
    const b = randInt(rng, 12, 24);
    const c = randInt(rng, 11, 35);
    const ans = a * b + c;
    const text = getMultiStepAreaText(lang, a, b, c, ans);
    const { options, correctIndex } = makeNumericOptions(ans, rng, 6);
    const tens = Math.floor(b / 10) * 10;
    const ones = b % 10;
    return {
      id: `mental-area-${index}`,
      index,
      category: 'mental',
      prompt: text.prompt,
      options,
      correctIndex,
      numericAnswer: ans,
      hint: text.hint,
      explanation: text.explanation,
      svg: {
        kind: 'area_model',
        widthA: String(tens),
        widthB: String(ones),
        heightLabel: String(a),
        subLabel: `+ ${c}`,
      },
    };
  }

  if (variant === 3) {
    // Unit ratio
    const n = randInt(rng, 3, 6);
    const unit = randInt(rng, difficulty === 'challenge' ? 7 : 4, difficulty === 'challenge' ? 16 : 9);
    let m = randInt(rng, n + 2, n + (difficulty === 'challenge' ? 7 : 5));
    if (m === n) m += 2;
    const totalN = n * unit;
    const ans = m * unit;
    const text = getRatioText(lang, n, totalN, m, unit, ans);
    const { options, correctIndex } = makeNumericOptions(ans, rng, unit);
    return {
      id: `mental-ratio-${index}`,
      index,
      category: 'mental',
      prompt: text.prompt,
      options,
      correctIndex,
      numericAnswer: ans,
      hint: text.hint,
      explanation: text.explanation,
      svg: {
        kind: 'proportion_bars',
        topLabel: `${n}×`,
        topValue: String(totalN),
        bottomLabel: `${m}×`,
        bottomValue: '?',
        ratioPercent: Math.min(95, Math.round((n / m) * 100)),
      },
    };
  }

  // Variant 4: fast multi-step area decomposition
  const a = randInt(rng, difficulty === 'challenge' ? 11 : 6, difficulty === 'challenge' ? 17 : 12);
  const b = randInt(rng, 14, difficulty === 'challenge' ? 38 : 26);
  const c = randInt(rng, 15, 49);
  const ans = a * b + c;
  const text = getMultiStepAreaText(lang, a, b, c, ans);
  const { options, correctIndex } = makeNumericOptions(ans, rng, 5);
  const tens = Math.floor(b / 10) * 10;
  const ones = b % 10;
  return {
    id: `mental-multistep-${index}`,
    index,
    category: 'mental',
    prompt: text.prompt,
    options,
    correctIndex,
    numericAnswer: ans,
    hint: text.hint,
    explanation: text.explanation,
    svg: {
      kind: 'area_model',
      widthA: String(tens),
      widthB: String(ones),
      heightLabel: String(a),
      subLabel: `+ ${c}`,
    },
  };
}

function buildPuzzleItem(index: number, difficulty: Difficulty, lang: LangCode, rng: () => number): GeneratedChallengeItem {
  const variant = index % 5;

  if (variant === 0) {
    // Second-order difference sequence
    const start = randInt(rng, 2, 9);
    const stepBase = randInt(rng, difficulty === 'challenge' ? 3 : 2, difficulty === 'challenge' ? 6 : 4);
    const seq: number[] = [start];
    for (let i = 1; i <= 4; i++) {
      seq.push(seq[i - 1] + stepBase * i);
    }
    const ans = seq[4] + stepBase * 5;
    const ruleDesc: Record<LangCode, string> = {
      en: `Differences grow by +${stepBase} each step (+${stepBase}, +${stepBase * 2}, +${stepBase * 3}, +${stepBase * 4}, +${stepBase * 5})`,
      es: `Las diferencias suben +${stepBase} cada paso (+${stepBase}, +${stepBase * 2}, +${stepBase * 3}, +${stepBase * 4}, +${stepBase * 5})`,
      fr: `Les écarts augmentent de +${stepBase} à chaque étape (+${stepBase * 5} pour le dernier)`,
      de: `Die Differenzen wachsen je Schritt um +${stepBase} (+${stepBase * 5} am Ende)`,
      pt: `As diferenças aumentam +${stepBase} a cada passo (+${stepBase * 5} no último)`,
      ar: `تزيد الفروق بمقدار +${stepBase} في كل خطوة (+${stepBase * 5} أخيراً)`,
      hi: `अंतर हर कदम पर +${stepBase} बढ़ता है (अंत में +${stepBase * 5})`,
      ru: `Разности растут на +${stepBase} на каждом шаге (+${stepBase * 5} в конце)`,
      zh: `相邻差值每步增加 +${stepBase}（最后一步加 ${stepBase * 5}）`,
      ja: `階差が毎回 +${stepBase} ずつ増えます（最後は +${stepBase * 5}）`,
    };
    const text = getSequenceText(lang, seq, ruleDesc, ans);
    const { options, correctIndex } = makeNumericOptions(ans, rng, stepBase);
    return {
      id: `puzzle-seq-${index}`,
      index,
      category: 'puzzle',
      prompt: text.prompt,
      options,
      correctIndex,
      numericAnswer: ans,
      hint: text.hint,
      explanation: text.explanation,
      svg: {
        kind: 'sequence_nodes',
        nodes: [...seq.map(String), '?'],
      },
    };
  }

  if (variant === 1) {
    // Symbol system
    const a = randInt(rng, difficulty === 'challenge' ? 7 : 4, difficulty === 'challenge' ? 15 : 11);
    let b = randInt(rng, 3, difficulty === 'challenge' ? 14 : 9);
    if (b === a) b += 2;
    const ans = a + b;
    const text = getSymbolPuzzleText(lang, a, b, ans);
    const { options, correctIndex } = makeNumericOptions(ans, rng, 2);
    return {
      id: `puzzle-symbol-${index}`,
      index,
      category: 'puzzle',
      prompt: text.prompt,
      options,
      correctIndex,
      numericAnswer: ans,
      hint: text.hint,
      explanation: text.explanation,
      svg: {
        kind: 'symbol_balance',
        row1: `▲ + ▲ = ${a + a}`,
        row2: `▲ × ● = ${a * b}`,
        target: '● + ▲ = ?',
      },
    };
  }

  if (variant === 2) {
    // 3x3 Matrix rule: (c1 * c2) + c1 = c3
    const r1c1 = randInt(rng, 2, 5);
    const r1c2 = randInt(rng, 3, 6);
    const r2c1 = randInt(rng, 3, 6);
    const r2c2 = randInt(rng, 4, 7);
    const r3c1 = randInt(rng, difficulty === 'challenge' ? 5 : 3, difficulty === 'challenge' ? 8 : 6);
    const r3c2 = randInt(rng, difficulty === 'challenge' ? 5 : 3, difficulty === 'challenge' ? 9 : 7);
    const r1c3 = r1c1 * r1c2 + r1c1;
    const r2c3 = r2c1 * r2c2 + r2c1;
    const ans = r3c1 * r3c2 + r3c1;
    const text = getMatrixPuzzleText(lang, ans);
    const { options, correctIndex } = makeNumericOptions(ans, rng, r3c1);
    return {
      id: `puzzle-matrix-${index}`,
      index,
      category: 'puzzle',
      prompt: text.prompt,
      options,
      correctIndex,
      numericAnswer: ans,
      hint: text.hint,
      explanation: text.explanation,
      svg: {
        kind: 'number_matrix',
        rows: [
          [String(r1c1), String(r1c2), String(r1c3)],
          [String(r2c1), String(r2c2), String(r2c3)],
          [String(r3c1), String(r3c2), '?'],
        ],
      },
    };
  }

  if (variant === 3) {
    // Handshake combinatorics
    const n = randInt(rng, difficulty === 'challenge' ? 8 : 5, difficulty === 'challenge' ? 12 : 8);
    const ans = (n * (n - 1)) / 2;
    const text = getHandshakeText(lang, n, ans);
    const { options, correctIndex } = makeNumericOptions(ans, rng, 3);
    return {
      id: `puzzle-handshake-${index}`,
      index,
      category: 'puzzle',
      prompt: text.prompt,
      options,
      correctIndex,
      numericAnswer: ans,
      hint: text.hint,
      explanation: text.explanation,
      svg: {
        kind: 'geometry_shape',
        shape: 'polygon',
        labels: Array.from({ length: Math.min(n, 6) }, (_, i) => `P${i + 1}`),
        centerText: `${n} → ?`,
      },
    };
  }

  // Variant 4: Clock angle
  const hourChoices = [2, 3, 4, 5, 8, 9, 10];
  const hour = hourChoices[randInt(rng, 0, hourChoices.length - 1)];
  const gap = hour > 6 ? 12 - hour : hour;
  const ans = gap * 30;
  const text = getClockAngleText(lang, hour, ans);
  const { options, correctIndex } = makeNumericOptions(ans, rng, 15);
  return {
    id: `puzzle-clock-${index}`,
    index,
    category: 'puzzle',
    prompt: text.prompt,
    options: options.map((o) => `${o}°`),
    correctIndex,
    numericAnswer: ans,
    hint: text.hint,
    explanation: text.explanation,
    svg: {
      kind: 'geometry_shape',
      shape: 'clock',
      labels: [String(hour), '12'],
      centerText: `${hour}:00`,
    },
  };
}

export function generateDeterministicRound(
  seed: number,
  mode: GameMode,
  difficulty: Difficulty,
  length: RoundLength,
  lang: LangCode
): GeneratedChallengeItem[] {
  const rng = mulberry32(seed);

  // Build deterministic riddle pool ordered by difficulty preference
  const preferredRiddles = LOGIC_RIDDLE_BANK.filter((r) =>
    difficulty === 'challenge' ? r.difficulty === 'challenge' : r.difficulty === 'standard'
  );
  const remainingRiddles = LOGIC_RIDDLE_BANK.filter((r) =>
    difficulty === 'challenge' ? r.difficulty !== 'challenge' : r.difficulty !== 'standard'
  );
  const orderedRiddles = [...shuffleWithRng(preferredRiddles, rng), ...shuffleWithRng(remainingRiddles, rng)];
  let riddleCursor = 0;

  const categoryPlan: ChallengeCategory[] = [];
  if (mode === 'mental') {
    for (let i = 0; i < length; i++) categoryPlan.push('mental');
  } else if (mode === 'logic') {
    for (let i = 0; i < length; i++) categoryPlan.push('logic');
  } else if (mode === 'puzzle') {
    for (let i = 0; i < length; i++) categoryPlan.push('puzzle');
  } else {
    // Balanced mix across all 3 categories
    const pattern: ChallengeCategory[] = ['mental', 'logic', 'puzzle'];
    for (let i = 0; i < length; i++) {
      categoryPlan.push(pattern[i % pattern.length]);
    }
  }

  return categoryPlan.map((cat, idx) => {
    if (cat === 'mental') {
      return buildMentalItem(idx, difficulty, lang, rng);
    }
    if (cat === 'puzzle') {
      return buildPuzzleItem(idx, difficulty, lang, rng);
    }
    // Logic riddle with deterministic option permutation
    const entry = orderedRiddles[riddleCursor % orderedRiddles.length];
    riddleCursor++;
    const localized = entry.locales[lang] ?? entry.locales.en;
    const indexedOptions = localized.options.map((text, optIdx) => ({
      text,
      isCorrect: optIdx === entry.correctIndex,
    }));
    const shuffledOptions = shuffleWithRng(indexedOptions, rng);
    const correctIndex = shuffledOptions.findIndex((o) => o.isCorrect);
    return {
      id: `${entry.id}-${idx}`,
      index: idx,
      category: 'logic',
      prompt: localized.prompt,
      options: shuffledOptions.map((o) => o.text),
      correctIndex,
      hint: localized.hint,
      explanation: localized.explanation,
      svg: entry.svg,
    };
  });
}
