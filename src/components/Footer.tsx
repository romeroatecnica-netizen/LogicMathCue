import type { LegalStrings } from '../i18n/legalLocales';
import type { TranslationBundle } from '../i18n/types';
import type { LangCode, PageRoute } from '../types/game';

interface FooterProps {
  lang: LangCode;
  t: TranslationBundle;
  legal: LegalStrings;
  onNavigate: (page: PageRoute) => void;
  onOpenCookieSettings: () => void;
}

export function Footer({ lang, t, legal, onNavigate, onOpenCookieSettings }: FooterProps) {
  function buildPageHref(page: PageRoute): string {
    const params = new URLSearchParams();
    if (lang !== 'en') params.set('lang', lang);
    if (page !== 'home') params.set('page', page);
    const qs = params.toString();
    return qs ? `/?${qs}` : '/';
  }

  const legalNavItems: { page: Exclude<PageRoute, 'home'>; label: string }[] = [
    { page: 'about', label: legal.footerLinks.about },
    { page: 'privacy', label: legal.footerLinks.privacy },
    { page: 'cookies', label: legal.footerLinks.cookies },
    { page: 'legal', label: legal.footerLinks.legal },
    { page: 'contact', label: legal.footerLinks.contact },
  ];

  return (
    <footer className="no-print border-t border-[#E2E8F0] bg-white mt-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-8 space-y-5">
        <nav
          aria-label="Legal & Trust Links"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-700"
        >
          {legalNavItems.map((item) => (
            <a
              key={item.page}
              href={buildPageHref(item.page)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.page);
              }}
              className="hover:text-[#1E40AF] hover:underline whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenCookieSettings}
            className="hover:text-[#1E40AF] hover:underline cursor-pointer whitespace-nowrap"
          >
            {legal.footerLinks.cookieSettings}
          </button>
          <a
            href="mailto:contacto@bastelar.com"
            className="text-slate-600 hover:text-[#1E40AF] hover:underline whitespace-nowrap"
          >
            contacto@bastelar.com
          </a>
        </nav>

        <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <span>{t.footer.brandNote}</span>
          <span>{t.footer.canonicalNotice}</span>
        </div>
      </div>
    </footer>
  );
}
