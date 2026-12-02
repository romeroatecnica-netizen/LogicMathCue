import type { LangCode, PageRoute } from '../types/game';

export const CANONICAL_ORIGIN = 'https://logicmathcue.bastelar.com';

export interface LanguageMeta {
  code: LangCode;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  hreflang: string;
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr', hreflang: 'en' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr', hreflang: 'es' },
  { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr', hreflang: 'fr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr', hreflang: 'de' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', dir: 'ltr', hreflang: 'pt' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl', hreflang: 'ar' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr', hreflang: 'hi' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', dir: 'ltr', hreflang: 'ru' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', dir: 'ltr', hreflang: 'zh' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', dir: 'ltr', hreflang: 'ja' },
];

export function isValidLangCode(code: string | null | undefined): code is LangCode {
  if (!code) return false;
  return SUPPORTED_LANGUAGES.some((item) => item.code === code);
}

export function getLanguageMeta(code: LangCode): LanguageMeta {
  return SUPPORTED_LANGUAGES.find((item) => item.code === code) ?? SUPPORTED_LANGUAGES[0];
}

export function getCanonicalUrl(lang: LangCode, page: PageRoute = 'home'): string {
  const params = new URLSearchParams();
  if (lang !== 'en') {
    params.set('lang', lang);
  }
  if (page !== 'home') {
    params.set('page', page);
  }
  const qs = params.toString();
  return qs ? `${CANONICAL_ORIGIN}/?${qs}` : `${CANONICAL_ORIGIN}/`;
}

export function detectInitialLanguage(): LangCode {
  if (typeof window === 'undefined') return 'en';

  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang')?.toLowerCase();
  if (isValidLangCode(urlLang)) {
    return urlLang;
  }

  try {
    const saved = window.localStorage.getItem('logicmathcue_lang_v1');
    if (isValidLangCode(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access restrictions
  }

  const navLangs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const raw of navLangs) {
    if (!raw) continue;
    const base = raw.toLowerCase().split('-')[0];
    if (isValidLangCode(base)) {
      return base;
    }
  }

  return 'en';
}

export interface SeoPayload {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  howToName: string;
  howToSteps: { name: string; text: string }[];
  faqItems: { question: string; answer: string }[];
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applySeoToDocument(lang: LangCode, seo: SeoPayload, page: PageRoute = 'home', pageTitleOverride?: string) {
  if (typeof document === 'undefined') return;

  const meta = getLanguageMeta(lang);
  const canonicalUrl = getCanonicalUrl(lang, page);
  const resolvedTitle = pageTitleOverride ? `${pageTitleOverride} — LogicMathCue` : seo.title;

  document.documentElement.lang = meta.code;
  document.documentElement.dir = meta.dir;
  document.title = resolvedTitle;

  upsertMeta('meta[name="description"]', 'name', 'description', seo.description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', resolvedTitle);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', seo.ogDescription);
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', resolvedTitle);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.ogDescription);

  upsertLink('canonical', canonicalUrl);
  upsertLink('alternate', getCanonicalUrl('en', page), 'x-default');
  for (const item of SUPPORTED_LANGUAGES) {
    upsertLink('alternate', getCanonicalUrl(item.code, page), item.hreflang);
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'LogicMathCue',
        url: canonicalUrl,
        applicationCategory: 'GameApplication',
        operatingSystem: 'All',
        inLanguage: meta.code,
        description: seo.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'EUR',
        },
      },
      {
        '@type': 'HowTo',
        name: seo.howToName,
        step: seo.howToSteps.map((step) => ({
          '@type': 'HowToStep',
          name: step.name,
          text: step.text,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: seo.faqItems.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  let scriptEl = document.getElementById('logicmathcue-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'logicmathcue-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(jsonLd);
}
