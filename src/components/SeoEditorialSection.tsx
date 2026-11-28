import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { TranslationBundle } from '../i18n/types';

interface SeoEditorialSectionProps {
  t: TranslationBundle;
}

export function SeoEditorialSection({ t }: SeoEditorialSectionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2 border-t border-[#E2E8F0]">
          {t.guide.articles.map((article, idx) => (
            <article key={idx} className="space-y-2 pt-2">
              <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">{article.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{article.body}</p>
            </article>
          ))}
        </div>

        {/* Interactive Accordion FAQ */}
        <div className="pt-6 border-t border-[#E2E8F0]">
          <h3 className="font-display text-xl font-bold text-slate-900 mb-4">{t.guide.faqTitle}</h3>
          <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            {t.seo.faqItems.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-start font-display text-sm sm:text-base font-semibold text-slate-900 hover:text-[#1E40AF] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-4 text-sm text-slate-600 leading-relaxed max-w-3xl">{faq.answer}</div>
                  )}
                </div>
              );
            })}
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
