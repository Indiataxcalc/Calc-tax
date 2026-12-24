import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  List,
  ShieldCheck,
} from 'lucide-react';
import { CalculatorTab, TdsSubTab } from './Header';

interface EpfWithdrawalGuideArticleProps {
  onNavigate: (path: string, tool?: CalculatorTab, tdsSubTab?: TdsSubTab) => void;
  showBackButton?: boolean;
}

const EPF_TOC_ITEMS = [
  { id: 'which-epfo-form', label: 'Which EPFO Form Do You Need?' },
  { id: 'pf-withdrawal-rules-2026', label: 'PF Withdrawal Rules 2026: What Applies Now' },
  { id: 'quick-checklist', label: 'Before You Apply: Quick Checklist' },
  { id: 'step-by-step-online', label: 'How to Do EPF Withdrawal Online (Step by Step)' },
  { id: 'five-year-rule', label: 'Is EPF Withdrawal Taxable? The 5-Year Rule' },
  { id: 'tds-section-392-7', label: 'TDS on PF Withdrawal: Section 392(7)' },
  { id: 'worked-example', label: 'Worked Example (Illustration Only)' },
  { id: 'common-mistakes', label: 'Common Mistakes That Cause Rejection or Surprise TDS' },
  { id: 'transfer-your-pf', label: 'A Better Option on Job Change: Transfer Your PF' },
  { id: 'epf-withdrawal-faqs', label: 'FAQs' },
  { id: 'final-word', label: 'Final Word' },
];

const EPF_WITHDRAWAL_FAQS = [
  {
    q: '1. My claim was rejected. What should I check first?',
    a: 'Check the Date of Exit, your Aadhaar and bank KYC, and whether names match. Fix the mismatch, then file again.',
  },
  {
    q: '2. I got TDS even though I submitted Form 15G.',
    a: 'From tax year 2026-27, EPFO accepts Form 121 and not Form 15G. Claim the TDS as a refund in your ITR, and give Form 121 next time.',
  },
  {
    q: '3. Can I withdraw all my PF while still working?',
    a: 'No. Partial withdrawals are for specific needs, and a minimum balance must stay in your account. Full withdrawal is for retirement, job loss after the waiting period and similar cases.',
  },
  {
    q: '4. Is partial withdrawal (Form 31) subject to this TDS?',
    a: 'TDS under Section 392(7) applies to payment of the accumulated balance. Advances are generally treated differently, but confirm for your case.',
  },
  {
    q: '5. Does the 5-year rule count my old job?',
    a: 'Yes, if your old PF was transferred to your current UAN.',
  },
];

const ARTICLE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'EPF Withdrawal Online: Complete Rules, Procedure & Tax Guide (2026)',
  image: 'https://calctax.in/assets/epf-withdrawal-feature.jpg',
  description:
    'Step-by-step EPF withdrawal online via UAN: Forms 19, 31, 10C, 10D, 5-year rule, ₹50,000 TDS and Form 121. Updated for 2026',
  keywords:
    'epf withdrawal online, pf withdrawal rules 2026, form 19 form 31 form 10c form 10d, epf withdrawal taxability, section 392(7) tds, form 121 epf',
  author: {
    '@type': 'Person',
    name: 'Sumit Roy',
  },
  publisher: {
    '@type': 'Organization',
    name: 'calctax.in',
    url: 'https://calctax.in',
  },
  dateModified: '2026-12-24',
};

const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: EPF_WITHDRAWAL_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.q.replace(/^\d+\.\s*/, ''),
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};

export const EpfWithdrawalGuideArticle: React.FC<EpfWithdrawalGuideArticleProps> = ({
  onNavigate,
  showBackButton = true,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const nav = (e: React.MouseEvent, path: string, tool?: CalculatorTab, sub?: TdsSubTab) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path, tool, sub);
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const linkCls = 'text-violet-700 font-medium hover:underline underline-offset-2';

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />

      {showBackButton && (
        <div>
          <button
            type="button"
            onClick={() => onNavigate('/guides')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-700 hover:text-violet-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to PF &amp; Tax Guides</span>
          </button>
        </div>
      )}

      <div className="bg-white border border-violet-200/80 rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(109,40,217,0.05)]">
        {/* Title Banner */}
        <header className="px-6 sm:px-8 pt-6 pb-5 border-b border-violet-100 bg-gradient-to-r from-violet-50/80 via-white to-violet-50/40">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-600 mb-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800 font-semibold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>EPF Withdrawal Guide</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-violet-700 font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              <span>Last updated: 24 December 2026</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>FY 2026-27</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            EPF Withdrawal Online: Complete Rules, Procedure &amp; Tax Guide (2026)
          </h1>
        </header>

        <div className="px-6 sm:px-8 py-6 space-y-8 text-slate-700 leading-relaxed text-[15px] sm:text-base">
          {/* Preserved Feature Image */}
          <figure className="pt-1 pb-1">
            <div className="overflow-hidden rounded-xl border border-violet-200/80 bg-violet-50/40">
              <picture>
                <source srcSet="/assets/epf-withdrawal-feature.webp" type="image/webp" />
                <img
                  src="/assets/epf-withdrawal-feature.jpg"
                  alt="EPF Withdrawal Online: Complete Rules, Procedure & Tax Guide (2026)"
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover block"
                />
              </picture>
            </div>
          </figure>

          {/* Table of Contents */}
          <nav
            aria-label="Table of Contents"
            className="bg-violet-50/70 border border-violet-200 rounded-2xl p-5 sm:p-6 shadow-[0_2px_8px_rgba(109,40,217,0.04)]"
          >
            <div className="flex items-center gap-2 text-violet-900 font-display font-bold text-base sm:text-lg mb-3">
              <List className="w-5 h-5 text-violet-700 shrink-0" />
              <h3>Table of Contents</h3>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {EPF_TOC_ITEMS.map((item, idx) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className="inline-flex items-start gap-2 text-slate-700 hover:text-violet-700 transition-colors"
                  >
                    <span className="font-semibold text-violet-600 tabular-nums shrink-0">{idx + 1}.</span>
                    <span className="underline-offset-2 hover:underline">{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Intro */}
          <section className="space-y-4">
            <p>
              Most EPF claims get stuck for small reasons: the wrong form, a missing Date of Exit, or a mismatched
              bank account. Tax causes the other surprise, because withdrawing before 5 years of service can mean TDS
              on your PF balance. This guide shows which form to pick, how to file an EPF withdrawal online through
              your UAN, and when tax applies.
            </p>
          </section>

          {/* Which EPFO Form */}
          <section id="which-epfo-form" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">Which EPFO Form Do You Need?</h2>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-900">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Form</th>
                    <th className="px-4 py-3 font-semibold">Used for</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="px-4 py-3 font-semibold text-violet-900">Form 19</td>
                    <td className="px-4 py-3">Final PF settlement (your EPF balance)</td>
                  </tr>
                  <tr className="bg-violet-50/30">
                    <td className="px-4 py-3 font-semibold text-violet-900">Form 31</td>
                    <td className="px-4 py-3">Partial withdrawal (PF advance) while still employed</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-violet-900">Form 10C</td>
                    <td className="px-4 py-3">Pension withdrawal benefit or scheme certificate (EPS)</td>
                  </tr>
                  <tr className="bg-violet-50/30">
                    <td className="px-4 py-3 font-semibold text-violet-900">Form 10D</td>
                    <td className="px-4 py-3">Monthly pension claim (EPS)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The most common mix-up is Form 19 (your EPF) with Form 10C (your pension share under EPS). On the{' '}
              <a
                href="https://unifiedportal-mem.epfindia.gov.in/memberinterface/"
                target="_blank"
                rel="noopener noreferrer"
                className={linkCls}
              >
                Unified Member Portal
              </a>
              , the online claim screen shows the options that apply to you.
            </p>
          </section>

          {/* Rules 2026 */}
          <section id="pf-withdrawal-rules-2026" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">
              PF Withdrawal Rules 2026: What Applies Now
            </h2>
            <p>
              The EPF Scheme update effective 29 June 2026 reduced withdrawal categories to three: Essential Needs,
              Housing Needs and Special Circumstances, and members must keep at least 25% of the eligible balance. In
              plain terms:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Partial withdrawal (Form 31):</strong> a uniform minimum service of 12 months applies across
                all categories.
              </li>
              <li>
                <strong>Final settlement after job loss (Form 19):</strong> under the notified rule, you wait 12 months
                of unemployment. Retirement and some special cases are treated separately.
              </li>
              <li>
                <strong>Pension (EPS) withdrawal (Form 10C):</strong> a 36-month waiting period now applies, instead of
                two months.
              </li>
            </ul>
            <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-4 sm:p-5 flex gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-sm sm:text-[15px] text-amber-950">
                <strong>Pending change:</strong> on 19 November 2026, the EPFO board approved cutting the minimum
                balance from 25% to 10% and the final settlement wait from 12 months to 2 months, but these apply only
                after the scheme amendment is notified. Until you see it on the{' '}
                <a
                  href="https://www.epfindia.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-900 font-semibold underline underline-offset-2"
                >
                  official EPFO portal
                </a>
                , follow the current rules.
              </p>
            </div>
          </section>

          {/* Quick Checklist */}
          <section id="quick-checklist" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">Before You Apply: Quick Checklist</h2>
            <div className="bg-violet-50/50 border border-violet-200 rounded-xl p-4 sm:p-5">
              <ul className="space-y-2 text-sm sm:text-[15px]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span>UAN is active and linked with Aadhaar, PAN and your bank account</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span>Mobile number is linked, so you can receive the Aadhaar OTP</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span>Name, date of birth and bank details match across records</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span>Date of Exit is updated by your last employer</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span>
                    You know your PF balance (check the passbook or our{' '}
                    <a
                      href="/epf-interest-calculator"
                      onClick={(e) => nav(e, '/epf-interest-calculator', 'epf')}
                      className={linkCls}
                    >
                      EPF Interest Calculator
                    </a>
                    )
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* Step by step */}
          <section id="step-by-step-online" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">
              How to Do EPF Withdrawal Online (Step by Step)
            </h2>
            <ol className="list-decimal pl-5 space-y-2">
              <li>
                Log in to the{' '}
                <a
                  href="https://unifiedportal-mem.epfindia.gov.in/memberinterface/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkCls}
                >
                  Unified Member Portal
                </a>{' '}
                with your UAN, password and captcha.
              </li>
              <li>Open Online Services and choose Claim.</li>
              <li>Verify your bank account by entering the last four digits.</li>
              <li>
                Select the claim type: PF final settlement (Form 19), pension withdrawal (Form 10C) or PF advance
                (Form 31).
              </li>
              <li>Fill in the reason and address. Upload any document the portal asks for.</li>
              <li>Confirm with the Aadhaar OTP and submit.</li>
              <li>Track the claim under Track Claim Status.</li>
            </ol>
            <p>
              If your employer has not entered your Date of Exit, ask them to update it. Check whether your portal
              also offers a &ldquo;Mark Exit&rdquo; option. Approval and timelines depend on EPFO, so please do not
              count on a fixed date.
            </p>
          </section>

          {/* 5-Year Rule */}
          <section id="five-year-rule" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Is EPF Withdrawal Taxable? The 5-Year Rule
            </h2>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-900">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Your situation</th>
                    <th className="px-4 py-3 font-semibold">Tax treatment</th>
                    <th className="px-4 py-3 font-semibold">TDS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="px-4 py-3 font-medium">5 years or more of continuous service</td>
                    <td className="px-4 py-3">Tax-free</td>
                    <td className="px-4 py-3 font-semibold text-emerald-700">None</td>
                  </tr>
                  <tr className="bg-violet-50/30">
                    <td className="px-4 py-3 font-medium">Under 5 years, amount ₹50,000 or below</td>
                    <td className="px-4 py-3">Taxable part is added to your income</td>
                    <td className="px-4 py-3 font-semibold text-emerald-700">No TDS</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Under 5 years, amount above ₹50,000</td>
                    <td className="px-4 py-3">Taxable part is added to your income</td>
                    <td className="px-4 py-3 font-semibold text-violet-800">10% with PAN (20% without)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Service with a previous employer counts if your PF was transferred. Transferring PF between accounts is
              not a withdrawal and is not taxed. Withdrawals before 5 years because of ill health or the employer
              closing the business are usually treated as tax-free, but check your case.
            </p>
          </section>

          {/* TDS Section 392(7) */}
          <section id="tds-section-392-7" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">
              TDS on PF Withdrawal: Section 392(7)
            </h2>
            <p>
              Under the Income-tax Act, 2025, TDS on the taxable accumulated PF balance sits in{' '}
              <strong>Section 392(7)</strong>, which corresponds to Section 192A of the old Act. The TDS applies to
              taxable withdrawals above ₹50,000 at 10%. Rates did not change with the new Act.
            </p>
            <p>
              <strong>Form 121 (formerly Form 15G/15H):</strong> EPFO has said that Forms 15G and 15H are no longer
              valid for claiming EPF TDS exemption from tax year 2026-27, and Form 121 must be submitted. You can use
              it if your total tax for the year will be nil. See our{' '}
              <a
                href="/form-15g-pf-withdrawal"
                onClick={(e) => nav(e, '/form-15g-pf-withdrawal')}
                className={linkCls}
              >
                Form 121 guide
              </a>{' '}
              for how to fill it. Submit it with your claim, before the payment is made.
            </p>
          </section>

          {/* Worked Example */}
          <section id="worked-example" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Worked Example (Illustration Only)
            </h2>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5">
              <p>
                Suppose the taxable part of your withdrawal is <strong>₹1,20,000</strong>, you have 3 years of service,
                and your PAN is linked. TDS is 10%, which is <strong>₹12,000</strong>. Without PAN it would be{' '}
                <strong>₹24,000</strong>. With a valid Form 121 and nil total tax, TDS is nil. The taxable amount still
                goes into your income, so use our{' '}
                <a
                  href="/tds-calculator"
                  onClick={(e) => nav(e, '/tds-calculator', 'tds', 'salary')}
                  className={linkCls}
                >
                  Salary TDS Calculator
                </a>{' '}
                to see how it affects your tax. Other limits are in the{' '}
                <a
                  href="/tds-rates-2026-27"
                  onClick={(e) => nav(e, '/tds-rates-2026-27')}
                  className={linkCls}
                >
                  TDS Rates Chart
                </a>
                .
              </p>
            </div>
          </section>

          {/* Common Mistakes */}
          <section id="common-mistakes" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Common Mistakes That Cause Rejection or Surprise TDS
            </h2>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                <span>Applying before the Date of Exit is updated</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                <span>Mismatched PAN, Aadhaar or bank details</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                <span>Choosing Form 19 when you wanted pension (Form 10C)</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                <span>Ignoring job-transfer continuity, which breaks the 5-year count</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                <span>Submitting an old Form 15G after April 2026</span>
              </li>
            </ul>
          </section>

          {/* Transfer Your PF */}
          <section id="transfer-your-pf" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">
              A Better Option on Job Change: Transfer Your PF
            </h2>
            <p>
              Withdrawing at every job change restarts your 5-year clock and stops your balance from compounding.
              Moving the old balance to your new employer&apos;s UAN keeps both going. If you want to see what that
              money could grow to, try the{' '}
              <a
                href="/epf-interest-calculator"
                onClick={(e) => nav(e, '/epf-interest-calculator', 'epf')}
                className={linkCls}
              >
                EPF Interest Calculator
              </a>
              . The latest declared rate is <strong>8.25%</strong> (FY 2025-26).
            </p>
          </section>

          {/* FAQs */}
          <section id="epf-withdrawal-faqs" className="scroll-mt-24 space-y-3">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-violet-700 shrink-0" />
              <h2 className="font-display text-xl font-bold text-slate-900">FAQs</h2>
            </div>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {EPF_WITHDRAWAL_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="bg-white">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-4 sm:px-5 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-violet-50/40 transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="font-semibold text-slate-900 text-sm sm:text-[15px]">{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-violet-700 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Final Word */}
          <section id="final-word" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">Final Word</h2>
            <p>
              Pick the right form, match your KYC details and check your service period before you apply. If tax
              applies, submit Form 121 with your claim. Try our free{' '}
              <a
                href="/epf-interest-calculator"
                onClick={(e) => nav(e, '/epf-interest-calculator', 'epf')}
                className={linkCls}
              >
                EPF Interest Calculator
              </a>{' '}
              or read the{' '}
              <a
                href="/form-15g-pf-withdrawal"
                onClick={(e) => nav(e, '/form-15g-pf-withdrawal')}
                className={linkCls}
              >
                Form 121 guide
              </a>{' '}
              before withdrawing.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href="/epf-interest-calculator"
                onClick={(e) => nav(e, '/epf-interest-calculator', 'epf')}
                className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 text-xs sm:text-sm font-medium hover:bg-violet-100 transition-colors"
              >
                EPF Interest Calculator
              </a>
              <a
                href="/form-15g-pf-withdrawal"
                onClick={(e) => nav(e, '/form-15g-pf-withdrawal')}
                className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 text-xs sm:text-sm font-medium hover:bg-violet-100 transition-colors"
              >
                Form 121 Guide
              </a>
              <a
                href="/tds-calculator"
                onClick={(e) => nav(e, '/tds-calculator', 'tds', 'salary')}
                className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 text-xs sm:text-sm font-medium hover:bg-violet-100 transition-colors"
              >
                Salary TDS Calculator
              </a>
              <a
                href="/tds-rates-2026-27"
                onClick={(e) => nav(e, '/tds-rates-2026-27')}
                className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 text-xs sm:text-sm font-medium hover:bg-violet-100 transition-colors"
              >
                TDS Rates Chart
              </a>
            </div>
          </section>

          {/* Disclaimer */}
          <footer className="pt-4 border-t border-slate-200 flex gap-2.5 text-xs sm:text-sm text-slate-600">
            <ShieldCheck className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
            <p>
              <strong>Disclaimer:</strong> This guide gives general information and estimates, not certified tax
              filings or professional advice, and CalcTax does not guarantee claim approval or timelines. EPFO and tax
              rules change, so check the{' '}
              <a
                href="https://www.epfindia.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className={linkCls}
              >
                official EPFO portal
              </a>{' '}
              and{' '}
              <a
                href="https://www.incometax.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className={linkCls}
              >
                Income Tax Department
              </a>
              . Last updated: 24 December 2026.
            </p>
          </footer>
        </div>
      </div>
    </article>
  );
};
