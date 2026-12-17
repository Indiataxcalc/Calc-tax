import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Calculator,
  CheckCircle2,
  ChevronDown,
  FileText,
  HelpCircle,
  Info,
  List,
  ShieldCheck,
} from 'lucide-react';
import { CalculatorTab, TdsSubTab } from './Header';

interface Form15gGuideArticleProps {
  onNavigate: (path: string, tool?: CalculatorTab, tdsSubTab?: TdsSubTab) => void;
  showBackButton?: boolean;
}

const TOC_ITEMS = [
  { id: 'form-121-update', label: 'Form 15G New Name: It Is Now Form 121' },
  { id: 'what-is-form-15g', label: 'What Is Form 15G / 15H, and When Do You Need It?' },
  { id: 'form-121-pdf-download', label: 'Where to Get Form 15G for PF Withdrawal (Form 121 PDF Download)' },
  { id: 'details-ready', label: 'Keep These Details Ready' },
  { id: 'how-to-fill-pf', label: 'How to Fill Form 15G for PF Withdrawal (Form 121): Step by Step' },
  { id: 'how-to-fill-fd', label: 'How to Fill Form 15G Online for FD (SBI, YONO and Other Banks)' },
  { id: 'who-cannot-submit', label: 'Who Cannot Submit Form 15G / Form 121?' },
  { id: 'common-mistakes', label: 'Common Mistakes to Avoid' },
  { id: 'is-income-tax-free', label: 'Does This Form Make Income Tax-Free?' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'final-words', label: 'Final Words' },
];

const FORM_121_FAQS = [
  {
    q: '1. What is the new name of Form 15G?',
    a: 'Form 121. It replaces both Form 15G and Form 15H.',
  },
  {
    q: '2. Is Form 15G needed for every PF withdrawal?',
    a: 'No. Only when TDS would apply, such as withdrawals above ₹50,000 with under 5 years of service.',
  },
  {
    q: '3. Can I fill Form 15G online for PF withdrawal?',
    a: 'Yes, through the EPFO member portal where the option is available. Otherwise submit it offline with your claim.',
  },
  {
    q: '4. How do I do the SBI Form 15G download?',
    a: 'Log in to SBI net banking or YONO, or download the PDF from the official Income Tax site. Look for Form 121 as well.',
  },
  {
    q: '5. Can I submit Form 15G / 15H after TDS is deducted?',
    a: 'No. You can only claim a refund while filing your ITR.',
  },
  {
    q: '6. Do I need to submit it every year?',
    a: 'Yes. Submit a fresh form each financial year, ideally in April.',
  },
  {
    q: '7. Can senior citizens use it?',
    a: 'Yes. Form 121 now covers them, so there is no separate Form 15H.',
  },
];

const ARTICLE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'How to Fill Form 15G for PF Withdrawal (Now Form 121): Complete Guide for PF & FD TDS',
  image: 'https://calctax.in/assets/form-15g-pf-withdrawal-feature.jpg',
  description:
    'Step-by-step guide on how to fill Form 15G for PF withdrawal (now merged into Form 121 under Section 393(6) of the Income-tax Act, 2025), how it works for FD interest in SBI/YONO and other banks, eligibility, mistakes to avoid, and FAQs.',
  dateModified: '2026-12-17',
  author: {
    '@type': 'Person',
    name: 'Sumit Roy',
  },
  publisher: {
    '@type': 'Organization',
    name: 'calctax.in',
  },
};

export const Form15gGuideArticle: React.FC<Form15gGuideArticleProps> = ({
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
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-4 space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_JSON_LD) }}
      />

      {showBackButton && (
        <a
          href="/guides"
          onClick={(e) => nav(e, '/guides')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-violet-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to PF &amp; Tax Guides</span>
        </a>
      )}

      {/* Table of Contents (Immediately After Tool) */}
      <nav
        aria-label="Table of Contents"
        className="bg-violet-50/70 border border-violet-200 rounded-2xl p-5 sm:p-6 shadow-[0_2px_8px_rgba(109,40,217,0.04)]"
      >
        <div className="flex items-center gap-2 text-violet-900 font-display font-bold text-base sm:text-lg mb-3">
          <List className="w-5 h-5 text-violet-700 shrink-0" />
          <h2>Table of Contents</h2>
        </div>
        <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-[15px] text-slate-700">
          {TOC_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className="text-violet-800 hover:text-violet-950 hover:underline underline-offset-2 font-medium transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Main Body of Content (Verbatim) */}
      <div className="bg-white border border-violet-200/80 rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(109,40,217,0.05)]">
        <div className="px-6 sm:px-8 py-6 space-y-8 text-slate-700 leading-relaxed text-[15px] sm:text-base">
          {/* Feature Image (AI-Generated Disclosure + SEO Caption) */}
          <figure className="overflow-hidden rounded-xl border border-violet-200/80 bg-violet-50/40">
            <img
              src="/assets/form-15g-pf-withdrawal-feature.webp"
              alt="How to fill Form 15G for PF withdrawal (now Form 121) – AI-generated illustration showing Form 15G, PAN card, and EPF No TDS exemption"
              width={1200}
              height={675}
              loading="eager"
              decoding="async"
              className="w-full h-auto object-cover block"
            />
            <figcaption className="px-4 py-2.5 text-xs sm:text-[13px] text-slate-600 bg-slate-50/90 border-t border-violet-100 leading-snug">
              <strong>AI-generated illustration:</strong> How to fill Form 15G for PF withdrawal (now Form 121) to claim
              EPF &amp; FD TDS exemption and avoid 10% No TDS deduction with a valid PAN card.
            </figcaption>
          </figure>

          {/* Intro */}
          <p className="text-slate-800 text-[15px] sm:text-[17px] leading-relaxed">
            Many people lose 10% of their PF or FD interest to{' '}
            <a
              href="/tds-calculator"
              onClick={(e) => nav(e, '/tds-calculator', 'tds', 'salary')}
              className={linkCls}
            >
              TDS
            </a>{' '}
            only because they filed the wrong form, or filed it late. This guide shows you how to fill Form 15G for
            PF withdrawal, how the same form works for{' '}
            <a
              href="/tds-on-fd-calculator"
              onClick={(e) => nav(e, '/tds-on-fd-calculator', 'tds', 'fd')}
              className={linkCls}
            >
              FD interest
            </a>
            , and what its new name is. It is written in simple steps, so you can finish the form in a few minutes.
          </p>

          {/* Section 1: Form 121 Update */}
          <section id="form-121-update" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-violet-700 shrink-0" />
              <span>Form 15G New Name: It Is Now Form 121</span>
            </h2>
            <p>
              First, the big update. The old Form 15G and Form 15H have been merged into one declaration called{' '}
              <strong>Form 121</strong>, under the Income-tax Act, 2025, from 1 April 2026. The legal section is now
              393(6), which replaces sections 197A(1), 197A(1A) and 197A(1C) of the old Act.
            </p>
            <p>
              EPFO has also said that Forms 15G and 15H are no longer valid for claiming EPF TDS exemption from tax
              year 2026-27. So if you search for &ldquo;PF Form 15G download PDF&rdquo; or &ldquo;SBI Form 15G
              download&rdquo; today, you should end up with Form 121.
            </p>

            <div className="overflow-x-auto border border-violet-200 rounded-xl mt-3">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-violet-50 border-b border-violet-200 text-violet-950">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold" />
                    <th className="py-2.5 px-4 font-semibold">Form 15G (old)</th>
                    <th className="py-2.5 px-4 font-semibold">Form 15H (old)</th>
                    <th className="py-2.5 px-4 font-semibold">Form 121 (new)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-violet-100">
                  <tr className="hover:bg-violet-50/40">
                    <td className="py-2.5 px-4 font-semibold text-slate-900">Who used it</td>
                    <td className="py-2.5 px-4 text-slate-700">Residents below 60</td>
                    <td className="py-2.5 px-4 text-slate-700">Residents aged 60+</td>
                    <td className="py-2.5 px-4 font-semibold text-violet-800">All eligible residents</td>
                  </tr>
                  <tr className="hover:bg-violet-50/40">
                    <td className="py-2.5 px-4 font-semibold text-slate-900">Status</td>
                    <td className="py-2.5 px-4 text-slate-600">Replaced</td>
                    <td className="py-2.5 px-4 text-slate-600">Replaced</td>
                    <td className="py-2.5 px-4 font-semibold text-emerald-700">Valid from 1 April 2026</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 2: What Is Form 15G / 15H */}
          <section id="what-is-form-15g" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              What Is Form 15G / 15H, and When Do You Need It?
            </h2>
            <p>
              It is a self-declaration. You tell the payer (EPFO or your bank) that your total tax for the year will
              be nil, so they should not deduct TDS.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>
                  <a
                    href="/pf-withdrawal-guide"
                    onClick={(e) => nav(e, '/pf-withdrawal-guide')}
                    className={linkCls}
                  >
                    PF withdrawal
                  </a>
                  :
                </strong>{' '}
                TDS usually applies when you withdraw more than ₹50,000 before completing 5 years of continuous
                service. The rate is generally 10% with PAN and higher without it.
              </li>
              <li>
                <strong>
                  <a
                    href="/tds-on-fd-calculator"
                    onClick={(e) => nav(e, '/tds-on-fd-calculator', 'tds', 'fd')}
                    className={linkCls}
                  >
                    FD interest
                  </a>
                  :
                </strong>{' '}
                the bank deducts 10% TDS once interest crosses its yearly limit. As far as I know, this is ₹50,000
                for most people and ₹1,00,000 for senior citizens per bank. Please check your bank&apos;s current
                limit.
              </li>
            </ul>
          </section>

          {/* Section 3: Where to Get Form 121 PDF */}
          <section id="form-121-pdf-download" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-violet-700 shrink-0" />
              <span>Where to Get Form 15G for PF Withdrawal (Form 121 PDF Download)</span>
            </h2>
            <p>You have three safe options:</p>
            <ol className="list-decimal pl-5 space-y-2 bg-violet-50/60 border border-violet-200 rounded-xl py-4 pr-4">
              <li>
                <strong>
                  Income Tax Department website (
                  <a
                    href="https://www.incometaxindia.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkCls}
                  >
                    incometaxindia.gov.in
                  </a>
                  ).
                </strong>{' '}
                This is the official Form 121 PDF.
              </li>
              <li>
                <strong>
                  <a
                    href="https://unifiedportal-mem.epfindia.gov.in/memberinterface/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkCls}
                  >
                    EPFO member portal
                  </a>
                  .
                </strong>{' '}
                It supports your PF claim and the declaration.
              </li>
              <li>
                <strong>Your bank&apos;s net banking or branch.</strong> Most banks give a pre-filled form.
              </li>
            </ol>
            <p className="text-sm text-slate-600">
              Download only from official or bank sites. Random PDF sites can be outdated.
            </p>
          </section>

          {/* Section 4: Details Ready */}
          <section id="details-ready" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Keep These Details Ready
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                'PAN (linked with Aadhaar and UAN)',
                'UAN and bank account details for PF',
                'FD account numbers and expected interest',
                'Your estimate of total income for the year',
                'Address, mobile number and email',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 bg-slate-50 border border-slate-200/80 rounded-lg px-3.5 py-2.5 text-sm text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Section 5: Step-by-Step PF Withdrawal */}
          <section id="how-to-fill-pf" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              How to Fill Form 15G for PF Withdrawal (Form 121): Step by Step
            </h2>
            <ol className="list-decimal pl-5 space-y-2.5 bg-slate-50/80 border border-slate-200 rounded-xl py-4 pr-4">
              <li>
                <strong>Step 1: Check your eligibility.</strong> Your estimated tax on total income must be nil. Add
                salary, interest, rent and the taxable part of the PF amount.
              </li>
              <li>
                <strong>Step 2: Check your service period.</strong> If you have completed 5 years of continuous
                service, TDS normally does not apply. You do not need the form.
              </li>
              <li>
                <strong>Step 3: Enter personal details.</strong> Write your name exactly as on PAN, PAN number,
                status (individual) and residential status.
              </li>
              <li>
                <strong>Step 4: Fill the income estimate.</strong> Put your estimated total income for the year and
                the income for which you want no TDS (here, the EPF amount).
              </li>
              <li>
                <strong>Step 5: Mention earlier declarations.</strong> If you have already given the form elsewhere
                this year, list those details honestly.
              </li>
              <li>
                <strong>Step 6: Sign and date.</strong> Online submissions use OTP or login as confirmation.
              </li>
              <li>
                <strong>Step 7: Submit before the payment.</strong> This is a preventive declaration, so it must
                reach the payer before the PF is paid out or the interest is credited. A late form will not undo TDS
                already cut.
              </li>
            </ol>
            <p>
              For PF Form 15G online fill, follow the prompts on the{' '}
              <a
                href="https://unifiedportal-mem.epfindia.gov.in/memberinterface/"
                target="_blank"
                rel="noopener noreferrer"
                className={linkCls}
              >
                EPFO member portal
              </a>{' '}
              while raising your claim. If an online option is not shown, submit the filled form with your offline
              claim. Screens change, so follow what the portal displays.
            </p>
          </section>

          {/* Section 6: FD (SBI, YONO and Other Banks) */}
          <section id="how-to-fill-fd" className="scroll-mt-24 space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              How to Fill Form 15G Online for FD (SBI, YONO and Other Banks)
            </h2>

            <div className="space-y-2">
              <p className="font-semibold text-slate-900">
                How to fill Form 15G online in SBI / SBI Form 15G/H online submission:
              </p>
              <p>
                According to one 2026 guide, the path is: log in to SBI net banking, go to e-Services and choose the
                option to submit Form 15G/15H, select the financial year, enter your PAN, choose the FD accounts,
                confirm the declaration and download the acknowledgement. In the YONO app, the option sits under
                Services. SBI may now label it Form 121, and menus can differ, so look for &ldquo;Form 15G/15H&rdquo;
                or &ldquo;Form 121&rdquo; in the services section.
              </p>
            </div>

            <div className="bg-violet-50/60 border border-violet-200 rounded-xl p-4 sm:p-5 space-y-2">
              <p className="font-semibold text-slate-900">How to fill Form 15G in YONO SBI (quick version):</p>
              <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-[15px]">
                <li>Open the YONO app and log in.</li>
                <li>Go to Services and find the Form 15G/15H or Form 121 option.</li>
                <li>Select the year and the FDs.</li>
                <li>Check your PAN and estimated income, then submit.</li>
                <li>Save the acknowledgement.</li>
              </ol>
            </div>

            <div className="space-y-2">
              <p>
                <strong>How to fill Form 15G online in IndusInd Bank:</strong> log in to net banking or the mobile
                app and look for the tax or service-request section. If you cannot find it, visit a branch or call
                customer care. The form and the information needed are largely the same everywhere.
              </p>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-2.5 text-sm text-amber-950">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <p>
                  <strong>Important:</strong> Form 121 must be given separately to every bank or institution from
                  which you earn TDS-eligible income. One form given to SBI does not cover FDs at another bank.
                </p>
              </div>
              <p>
                <strong>How to fill Form 15G online PDF (offline way):</strong> download the PDF, fill it, sign it
                and submit it at your branch.
              </p>
            </div>
          </section>

          {/* Section 7: Who Cannot Submit */}
          <section id="who-cannot-submit" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Who Cannot Submit Form 15G / Form 121?
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>People whose estimated tax for the year is more than nil</li>
              <li>Anyone who has to give a false or guessed declaration</li>
              <li>NRIs, as they cannot use Form 15G, 15H or Form 121</li>
            </ul>
            <p className="text-sm text-slate-600">
              False declarations can attract penalties, so be honest about your income.
            </p>
          </section>

          {/* Section 8: Common Mistakes */}
          <section id="common-mistakes" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Common Mistakes to Avoid
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Using the old Form 15G after April 2026</li>
              <li>Submitting after TDS is cut</li>
              <li>Wrong PAN or a name that does not match</li>
              <li>Forgetting small incomes such as savings interest or freelance pay</li>
              <li>Submitting only once when you have FDs in many banks</li>
            </ul>
          </section>

          {/* Section 9: Does This Make Income Tax-Free? */}
          <section id="is-income-tax-free" className="scroll-mt-24 space-y-2.5">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Does This Form Make Income Tax-Free?
            </h2>
            <p>
              No. The declaration only stops TDS. If the income is taxable, you may still need to report it in your
              return. Always show the income in your ITR.
            </p>
          </section>

          {/* Section 10: FAQs */}
          <section id="faqs" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-violet-700 shrink-0" />
              <span>FAQs</span>
            </h2>
            <div className="border border-violet-200/80 rounded-xl divide-y divide-violet-100">
              {FORM_121_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-4 sm:px-5 py-3.5 text-left flex items-center justify-between gap-4 hover:bg-violet-50/50 transition-colors"
                    >
                      <span className="font-display text-sm sm:text-base font-semibold text-slate-900">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-violet-700' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Final Words */}
          <section id="final-words" className="scroll-mt-24 space-y-3 bg-violet-50/70 border border-violet-200 rounded-xl p-5">
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">Final Words</h2>
            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              Knowing how to fill Form 15G for PF withdrawal (now Form 121) saves you from locked-up money and refund
              waits. Check your service years, estimate your income honestly, use the official form, and submit it
              before the payment. For complex income, ask a CA. You can also use the{' '}
              <a
                href="/tds-calculator"
                onClick={(e) => nav(e, '/tds-calculator', 'tds', 'salary')}
                className={linkCls}
              >
                TDS
              </a>{' '}
              and{' '}
              <a
                href="/epf-interest-calculator"
                onClick={(e) => nav(e, '/epf-interest-calculator', 'epf')}
                className={linkCls}
              >
                EPF calculators
              </a>{' '}
              on calctax.in to estimate your tax.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href="/tds-on-fd-calculator"
                onClick={(e) => nav(e, '/tds-on-fd-calculator', 'tds', 'fd')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-violet-700 text-white text-xs font-semibold hover:bg-violet-800 transition-colors"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>TDS on FD Calculator</span>
              </a>
              <a
                href="/epf-interest-calculator"
                onClick={(e) => nav(e, '/epf-interest-calculator', 'epf')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-violet-800 text-xs font-semibold border border-violet-200 hover:bg-violet-50 transition-colors"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>EPF Interest Calculator</span>
              </a>
            </div>
          </section>

          {/* Last Updated Notice */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <Info className="w-4 h-4 text-violet-700 shrink-0 mt-0.5" />
            <p>
              Last updated: December 2026. Rules and bank screens change, so confirm with EPFO, your bank and the
              Income Tax Department
            </p>
          </div>

          {/* Related Internal Links */}
          <div className="pt-2 border-t border-violet-100">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
              Related Guides &amp; Calculators
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
              <a
                href="/guides"
                onClick={(e) => nav(e, '/guides')}
                className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors"
              >
                PF &amp; Tax Guides
              </a>
              <a
                href="/pf-withdrawal-guide"
                onClick={(e) => nav(e, '/pf-withdrawal-guide')}
                className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors"
              >
                EPF Withdrawal Online
              </a>
              <a
                href="/tds-rates-2026-27"
                onClick={(e) => nav(e, '/tds-rates-2026-27')}
                className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors"
              >
                TDS Rates Chart FY 2026-27
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
