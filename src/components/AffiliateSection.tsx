import { ExternalLink } from 'lucide-react';
import { AFFILIATE_PRODUCTS, buildAmazonEsAffiliateUrl } from '../config/affiliate';
import type { TranslationBundle } from '../i18n/types';
import type { LangCode } from '../types/game';

interface AffiliateSectionProps {
  lang: LangCode;
  t: TranslationBundle;
}

export function AffiliateSection({ lang, t }: AffiliateSectionProps) {
  return (
    <section
      aria-labelledby="affiliate-heading"
      className="no-print mx-auto max-w-[1200px] px-4 sm:px-6 my-12"
    >
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <h2 id="affiliate-heading" className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              {t.affiliate.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600">{t.affiliate.subtitle}</p>
          </div>
          <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">Amazon.es</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {AFFILIATE_PRODUCTS.map((product) => {
            const href = buildAmazonEsAffiliateUrl(product.amazonQuery);
            const title = product.titleByLang[lang] ?? product.titleByLang.en;
            const category = product.categoryByLang[lang] ?? product.categoryByLang.en;
            const note = product.noteByLang[lang] ?? product.noteByLang.en;

            return (
              <a
                key={product.id}
                href={href}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="group flex flex-col bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl overflow-hidden hover:border-[#1E40AF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
              >
                <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                  <img
                    src={product.imageSrc}
                    alt={title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>
                <div className="flex-1 p-4 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
                      <span>{category}</span>
                      <span className="tabular-nums font-semibold text-slate-900">
                        {t.affiliate.approxPricePrefix} {product.approxPriceEur}
                      </span>
                    </div>
                    <h3 className="font-display text-sm font-bold text-slate-900 group-hover:text-[#1E40AF] transition-colors leading-snug">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{note}</p>
                  </div>

                  <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-semibold text-[#1E40AF]">
                    <span>{t.affiliate.viewOnAmazon}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        <p className="mt-5 text-xs text-slate-500 leading-relaxed">{t.affiliate.disclosure}</p>
      </div>
    </section>
  );
}
