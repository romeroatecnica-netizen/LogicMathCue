import { ArrowLeft, Check, Copy, ExternalLink, Mail, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import type { LegalStrings } from '../i18n/legalLocales';
import type { LangCode, PageRoute } from '../types/game';

interface LegalPagesProps {
  page: Exclude<PageRoute, 'home'>;
  lang: LangCode;
  legal: LegalStrings;
  onNavigate: (page: PageRoute) => void;
  onOpenCookieSettings: () => void;
}

export function LegalPages({
  page,
  lang,
  legal,
  onNavigate,
  onOpenCookieSettings,
}: LegalPagesProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(legal.contact.topics[0] ?? 'Support');
  const [message, setMessage] = useState('');
  const [formFeedback, setFormFeedback] = useState<'idle' | 'copied' | 'error'>('idle');

  function getPageHref(targetPage: PageRoute): string {
    const params = new URLSearchParams();
    if (lang !== 'en') params.set('lang', lang);
    if (targetPage !== 'home') params.set('page', targetPage);
    const qs = params.toString();
    return qs ? `/?${qs}` : '/';
  }

  function handleBuildMailtoHref(): string {
    const subject = `[LogicMathCue] ${topic} — ${name.trim() || 'User'}`;
    const body = `${message.trim()}\n\n---\nFrom: ${name.trim()}\nEmail: ${email.trim() || 'N/A'}\nLanguage: ${lang}`;
    return `mailto:contacto@bastelar.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function handleCopyContactMessage() {
    if (!name.trim() || !message.trim()) {
      setFormFeedback('error');
      return;
    }
    const payload = `To: contacto@bastelar.com\nSubject: [LogicMathCue] ${topic}\nFrom: ${name.trim()} (${email.trim() || 'no email'})\n\n${message.trim()}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(payload).then(() => {
        setFormFeedback('copied');
        window.setTimeout(() => setFormFeedback('idle'), 4000);
      }).catch(() => {});
    }
  }

  return (
    <section className="mx-auto max-w-[960px] px-4 sm:px-6 py-8 sm:py-12">
      <div className="mb-6">
        <a
          href={getPageHref('home')}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E40AF] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{legal.backToGame}</span>
        </a>
      </div>

      <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-10 space-y-6">
        {page === 'about' && (
          <>
            <header className="border-b border-[#E2E8F0] pb-5">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                {legal.about.title}
              </h1>
              <p className="mt-2 text-base text-slate-600 leading-relaxed">{legal.about.subtitle}</p>
            </header>

            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              {legal.about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <section className="pt-4 border-t border-[#E2E8F0] space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {legal.about.methodologyTitle}
              </h2>
              <ul className="list-disc ps-5 space-y-2 text-sm text-slate-700 leading-relaxed">
                {legal.about.methodologyPoints.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </section>
          </>
        )}

        {page === 'privacy' && (
          <>
            <header className="border-b border-[#E2E8F0] pb-5">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                {legal.privacy.title}
              </h1>
              <p className="mt-1 text-xs text-slate-500">{legal.privacy.updated}</p>
            </header>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{legal.privacy.intro}</p>

            <section className="pt-4 border-t border-[#E2E8F0] space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#1E40AF]" aria-hidden="true" />
                <span>{legal.privacy.adsenseTitle}</span>
              </h2>
              <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                {legal.privacy.adsenseParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://adssettings.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-[#1E40AF] hover:border-[#1E40AF]"
                >
                  <span>{legal.privacy.adsSettingsLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-[#1E40AF] hover:border-[#1E40AF]"
                >
                  <span>{legal.privacy.aboutAdsLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </section>

            <section className="pt-4 border-t border-[#E2E8F0] space-y-2">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {legal.privacy.localStorageTitle}
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">{legal.privacy.localStorageBody}</p>
            </section>

            <section className="pt-4 border-t border-[#E2E8F0] space-y-2">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {legal.privacy.rightsTitle}
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">{legal.privacy.rightsBody}</p>
            </section>
          </>
        )}

        {page === 'cookies' && (
          <>
            <header className="border-b border-[#E2E8F0] pb-5">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                {legal.cookies.title}
              </h1>
              <p className="mt-1 text-xs text-slate-500">{legal.cookies.updated}</p>
            </header>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{legal.cookies.intro}</p>

            <div className="overflow-x-auto border border-[#E2E8F0] rounded-xl">
              <table className="w-full text-sm text-start border-collapse">
                <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs text-slate-600">
                  <tr>
                    {legal.cookies.tableHeaders.map((h, i) => (
                      <th key={i} className="py-3 px-4 font-semibold text-start">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {legal.cookies.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="text-slate-700">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className={`py-3 px-4 ${cIdx === 0 ? 'font-mono text-xs text-slate-900' : ''}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <section className="pt-4 border-t border-[#E2E8F0] space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-900">{legal.cookies.manageTitle}</h2>
              <p className="text-sm text-slate-700 leading-relaxed">{legal.cookies.manageBody}</p>
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-[#1E40AF] text-white text-xs font-semibold hover:bg-blue-900 transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                <span>{legal.cookies.openSettingsBtn}</span>
              </button>
            </section>
          </>
        )}

        {page === 'legal' && (
          <>
            <header className="border-b border-[#E2E8F0] pb-5">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                {legal.legal.title}
              </h1>
              <p className="mt-1 text-xs text-slate-500">{legal.legal.updated}</p>
            </header>

            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-900">{legal.legal.ownerTitle}</h2>
              <dl className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-xl bg-[#F8FAFC]">
                {legal.legal.ownerItems.map((item, idx) => (
                  <div key={idx} className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm">
                    <dt className="font-semibold text-slate-700">{item.label}</dt>
                    <dd className="text-slate-900">
                      {item.value.includes('@') ? (
                        <a href={`mailto:${item.value}`} className="text-[#1E40AF] font-semibold hover:underline">
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="pt-4 border-t border-[#E2E8F0] space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-900">{legal.legal.termsTitle}</h2>
              <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                {legal.legal.termsParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>
          </>
        )}

        {page === 'contact' && (
          <>
            <header className="border-b border-[#E2E8F0] pb-5">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                {legal.contact.title}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">{legal.contact.subtitle}</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-5 space-y-4">
                <h2 className="font-display text-base font-bold text-slate-900">{legal.contact.reasonsTitle}</h2>
                <ul className="list-disc ps-5 space-y-2 text-sm text-slate-700 leading-relaxed">
                  {legal.contact.reasons.map((r, idx) => (
                    <li key={idx}>{r}</li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-[#E2E8F0] text-sm">
                  <span className="text-slate-600 me-1.5">{legal.contact.directEmailLabel}</span>
                  <a
                    href="mailto:contacto@bastelar.com"
                    className="font-semibold text-[#1E40AF] hover:underline"
                  >
                    contacto@bastelar.com
                  </a>
                </div>
              </div>

              <div className="md:col-span-7 space-y-4">
                <h2 className="font-display text-base font-bold text-slate-900">{legal.contact.formTitle}</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="lmc-contact-name" className="block text-xs font-semibold text-slate-700 mb-1">
                      {legal.contact.nameLabel}
                    </label>
                    <input
                      id="lmc-contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
                    />
                  </div>
                  <div>
                    <label htmlFor="lmc-contact-email" className="block text-xs font-semibold text-slate-700 mb-1">
                      {legal.contact.emailLabel}
                    </label>
                    <input
                      id="lmc-contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="lmc-contact-topic" className="block text-xs font-semibold text-slate-700 mb-1">
                    {legal.contact.topicLabel}
                  </label>
                  <select
                    id="lmc-contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
                  >
                    {legal.contact.topics.map((tp, idx) => (
                      <option key={idx} value={tp}>
                        {tp}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="lmc-contact-msg" className="block text-xs font-semibold text-slate-700 mb-1">
                    {legal.contact.messageLabel}
                  </label>
                  <textarea
                    id="lmc-contact-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={legal.contact.messagePlaceholder}
                    className="w-full p-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
                  />
                </div>

                {formFeedback === 'error' && (
                  <p className="text-xs font-semibold text-red-600">{legal.contact.validationError}</p>
                )}
                {formFeedback === 'copied' && (
                  <p className="text-xs font-semibold text-[#059669] flex items-center gap-1.5">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>{legal.contact.copiedNotice}</span>
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={handleBuildMailtoHref()}
                    onClick={(e) => {
                      if (!name.trim() || !message.trim()) {
                        e.preventDefault();
                        setFormFeedback('error');
                      } else {
                        setFormFeedback('idle');
                      }
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#1E40AF] text-white text-xs font-semibold hover:bg-blue-900 transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{legal.contact.sendMailto}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyContactMessage}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-slate-800 text-xs font-semibold hover:border-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>{legal.contact.copyMessage}</span>
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </article>
    </section>
  );
}
