import type { TranslationBundle } from '../i18n/types';

interface FooterProps {
  t: TranslationBundle;
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="no-print border-t border-[#E2E8F0] bg-white mt-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
        <span>{t.footer.brandNote}</span>
        <span>{t.footer.canonicalNotice}</span>
      </div>
    </footer>
  );
}
