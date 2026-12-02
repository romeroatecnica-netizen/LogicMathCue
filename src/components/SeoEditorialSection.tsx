import { ChevronDown } from 'lucide-react';
import type { LegalStrings } from '../i18n/legalLocales';
import type { TranslationBundle } from '../i18n/types';

interface SeoEditorialSectionProps {
  t: TranslationBundle;
  legal: LegalStrings;
}

export function SeoEditorialSection({ t, legal }: SeoEditorialSectionProps) {
  return (
    <section id="guide" className="no-print mx-auto max-w-[1200px] px-4 sm:px-6 my-12">
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-10 space-y-10">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 text-balance">
            {t.guide.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">{t.guide.intro}</p>
        </div>

        {/* 4 Practical Editorial Strategy Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-[#E2E8F0]">
          {t.guide.articles.map((article, idx) => (
            <article key={idx} className="space-y-2 pt-2">
              <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">{article.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{article.body}</p>
            </article>
          ))}
        </div>

        {/* Worked Step-by-Step Practical Examples (Rich Indexable Content in Initial DOM) */}
        <div className="pt-6 border-t border-[#E2E8F0] space-y-5">
          <h2 className="font-display text-xl font-bold text-slate-900">{legal.examplesHeading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {legal.examples.map((ex, idx) => (
              <article key={idx} className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2">
                <h3 className="font-display text-sm font-bold text-[#1E40AF]">{ex.title}</h3>
                <p className="text-sm font-medium text-slate-900">{ex.problem}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{ex.solution}</p>
              </article>
            ))}
          </div>
        </div>

        {/* FAQ rendered directly in initial DOM using accessible native <details open> */}
        <div className="pt-6 border-t border-[#E2E8F0]">
          <h2 className="font-display text-xl font-bold text-slate-900 mb-4">{t.guide.faqTitle}</h2>
          <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            {t.seo.faqItems.map((faq, idx) => (
              <details key={idx} open className="group py-4">
                <summary className="list-none flex items-center justify-between gap-4 font-display text-sm sm:text-base font-semibold text-slate-900 hover:text-[#1E40AF] cursor-pointer">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed max-w-3xl">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>

        {/* Transparent Local-Only Notice */}
        <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-3.5 text-xs text-slate-600 leading-relaxed">
          {t.guide.localNotice}
        </div>
      </div>
    </section>
  );
}
