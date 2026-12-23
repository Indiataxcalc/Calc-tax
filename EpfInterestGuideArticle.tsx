import React, { useState } from 'react';
import {
  BookOpen,
  Calendar,
  ChevronDown,
  FileSpreadsheet,
  HelpCircle,
  Info,
  List,
  ShieldCheck,
} from 'lucide-react';
import { CalculatorTab, TdsSubTab } from './Header';

interface EpfInterestGuideArticleProps {
  onNavigate: (path: string, tool?: CalculatorTab, tdsSubTab?: TdsSubTab) => void;
}

const EPF_TOC_ITEMS = [
  { id: 'current-epf-rate', label: 'What Is the Current EPF Interest Rate?' },
  { id: 'how-to-use-epf', label: 'How to Use This EPF Calculator (Inputs Explained)' },
  { id: 'how-pf-contributions-work', label: 'How PF Contributions Work (EPF Calculator for Private Employees)' },
  { id: 'epf-one-year', label: 'EPF Interest Calculator for One Year' },
  { id: 'monthly-pf-calc', label: 'Monthly PF Calculator: How Interest Builds Up' },
  { id: 'epf-maturity-increment', label: 'EPF Maturity Calculator With Existing Balance and Increment' },
  { id: 'epf-excel', label: 'EPF Interest Calculator in Excel (Monthly and Yearly)' },
  { id: 'epf-7q-14b', label: 'EPF Late Payment Interest and Penalty (7Q and 14B)' },
  { id: 'is-epf-taxable', label: 'Is EPF Interest Taxable?' },
  { id: 'epf-tips', label: 'Tips to Get More From Your PF' },
  { id: 'epf-faqs', label: 'FAQs' },
  { id: 'epf-final-word', label: 'Final Word' },
];

const EPF_GUIDE_FAQS = [
  {
    q: '1. My passbook interest is different from the calculator. Why?',
    a: 'EPFO credits interest after the year-end, and it uses its own monthly method. Small differences come from rounding, the date contributions are credited, and mid-year withdrawals. Late deposits by your employer can also change the number.',
  },
  {
    q: '2. My employer contributes only on ₹15,000. What should I enter?',
    a: "Enter your full Basic + DA, then choose the employer split that matches your payslip. If you are unsure, check the employer's EPF line in your payslip.",
  },
  {
    q: '3. Is the 8.25% rate guaranteed for the next 20 years?',
    a: 'No. EPFO decides the rate each year. 8.25% is the latest declared rate, so use it for estimates, and redo the calculation when a new rate is declared.',
  },
  {
    q: '4. How do I check my actual EPF balance?',
    a: 'Use the EPFO member portal or the UMANG app with your UAN. Enter that balance as your opening balance in the tool.',
  },
  {
    q: '5. Does my balance earn interest if my employer has not paid yet?',
    a: 'Interest is paid only after contributions are credited. If dues are missing, ask your HR to pay, and escalate to EPFO if needed. The employer can also be liable for the 7Q and 14B charges.',
  },
  {
    q: '6. Should I raise my VPF contribution?',
    a: "It depends on your goals. Try changing the contribution percentage in the tool and look at the difference at retirement. Keep the tax limit in mind, and consider a CA's advice for large amounts.",
  },
];

export const EpfInterestGuideArticle: React.FC<EpfInterestGuideArticleProps> = ({ onNavigate }) => {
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
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-4 space-y-8">
      <div className="bg-white border border-violet-200/80 rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(109,40,217,0.05)]">
        {/* Title Banner */}
        <header className="px-6 sm:px-8 pt-6 pb-5 border-b border-violet-100 bg-gradient-to-r from-violet-50/80 via-white to-violet-50/40">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-600 mb-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800 font-semibold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>EPF Guide</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-violet-700 font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              <span>Last updated: 23 December 2026</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>FY 2026-27</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            EPF Interest Calculator (FY 2026-27): Calculate Your PF Balance, Interest and Maturity
          </h2>
        </header>

        <div className="px-6 sm:px-8 py-6 space-y-8 text-slate-700 leading-relaxed text-[15px] sm:text-base">
          {/* Table of Contents */}
          <nav
            aria-label="Table of Contents"
            className="bg-violet-50/70 border border-violet-200 rounded-2xl p-5 sm:p-6 shadow-[0_2px_8px_rgba(109,40,217,0.04)]"
          >
            <div className="flex items-center gap-2 text-violet-900 font-display font-bold text-base sm:text-lg mb-3">
              <List className="w-5 h-5 text-violet-700 shrink-0" />
              <h3>Table of Contents</h3>
            </div>
            <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-[15px] text-slate-700">
              {EPF_TOC_ITEMS.map((item) => (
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

          {/* Intro & Quick Answer */}
          <div className="space-y-4">
            <p className="text-slate-800 text-base sm:text-[17px] leading-relaxed">
              Most salaried people have a Provident Fund account, but few know what it will grow to. Your passbook
              shows a balance, yet it will not tell you how much you will have at 58, or how much interest you earn in
              a year. Our EPF interest calculator does that in a few seconds. It takes your salary, opening balance,
              contribution rate, age and yearly raise, and projects your PF balance up to retirement.
            </p>
            <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-4 sm:p-5 flex items-start gap-2.5 text-sm sm:text-[15px] text-emerald-950">
              <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <p>
                <strong>Quick answer:</strong> at the latest declared rate of 8.25%, a ₹3.5 lakh balance with ₹9,550
                added every month earns about ₹33,200 interest in one year.
              </p>
            </div>
          </div>

          <section id="current-epf-rate" className="scroll-mt-24 space-y-2.5">
            <h3 className="font-display text-xl font-bold text-slate-900">
              What Is the Current EPF Interest Rate?
            </h3>
            <p>
              The government ratified an <strong>8.25%</strong> rate for FY 2025-26, the third year in a row at this
              level. That is the latest declared rate. The rate for FY 2026-27 has not been announced, and EPFO
              usually decides it after the financial year ends. Our calculator therefore uses 8.25% as an assumption
              for projections. Real rates can go up or down, so treat long-term results as estimates.
            </p>
          </section>

          <section id="how-to-use-epf" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              How to Use This EPF Calculator (Inputs Explained)
            </h3>
            <ol className="list-decimal pl-5 space-y-2 bg-violet-50/60 border border-violet-200 rounded-xl py-4 pr-4 text-sm sm:text-[15px]">
              <li><strong>Monthly Basic + DA:</strong> from your payslip. Contributions are worked out on this amount.</li>
              <li><strong>Opening EPF balance:</strong> your current balance from the EPFO passbook or UMANG app.</li>
              <li><strong>Employee PF + VPF (%):</strong> 12% is standard. Add more if you contribute voluntarily.</li>
              <li><strong>Employer EPF split:</strong> how your employer&apos;s 12% is divided between EPF and pension.</li>
              <li><strong>Current age and retirement age:</strong> the tool uses 58 by default.</li>
              <li><strong>Salary hike %:</strong> your expected yearly raise, since contributions grow with salary.</li>
            </ol>
            <p>
              Press Calculate to see the projected balance. If you want your balance at a certain age, change the
              retirement age field.
            </p>
          </section>

          <section id="how-pf-contributions-work" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              How PF Contributions Work (EPF Calculator for Private Employees)
            </h3>
            <p>This part causes the most confusion for people in private jobs.</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px]">
              <li>You pay 12% of Basic + DA, and all of it goes to your EPF.</li>
              <li>
                Your employer pays 12% too, but it is split. The pension share (EPS) is 8.33% of wages capped at
                ₹15,000, so at most ₹1,250 a month. The rest goes to your EPF.
              </li>
              <li>Many employers contribute only on ₹15,000 instead of the full salary. Check your payslip to see which applies to you.</li>
            </ul>
            <p className="bg-slate-50/80 border border-slate-200 rounded-xl p-4 text-sm sm:text-[15px]">
              <strong>Example:</strong> with Basic + DA of ₹45,000 and full-wage contribution, you pay ₹5,400. Your
              employer pays ₹5,400, of which ₹1,250 goes to pension and ₹4,150 to EPF. That is <strong>₹9,550 a month</strong> into
              your EPF. If your employer contributes only on ₹15,000, the employer EPF share is just ₹550, and the
              monthly total falls to <strong>₹5,950</strong>.
            </p>
          </section>

          <section id="epf-one-year" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              EPF Interest Calculator for One Year
            </h3>
            <p>Take the same example: opening balance ₹3,50,000, monthly addition ₹9,550, rate 8.25%.</p>
            <p>
              Interest is worked out every month on the balance, using one-twelfth of the annual rate, and credited
              at the year end.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 bg-slate-50/80 border border-slate-200 rounded-xl py-4 pr-4 text-sm sm:text-[15px]">
              <li>Total contributions in a year: <strong>₹1,14,600</strong></li>
              <li>Interest earned: about <strong>₹33,208</strong></li>
              <li>Closing balance: about <strong>₹4,97,800</strong></li>
            </ul>
            <p>
              This is my own calculation on a standard monthly running-balance method. Your EPFO passbook can differ
              by a small amount because of rounding and timing of credits.
            </p>
            <p>
              <strong>About &ldquo;EPF interest calculator SBI&rdquo;:</strong> EPF is run by EPFO, not by any bank.
              Searches like &ldquo;EPF interest calculator for one year SBI&rdquo; usually come from people who
              receive their salary or withdrawal in an SBI account, or who work at SBI. The rate and rules are the
              same for everyone, so you can use this calculator whichever bank you use.
            </p>
          </section>

          <section id="monthly-pf-calc" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              Monthly PF Calculator: How Interest Builds Up
            </h3>
            <p>Think of the monthly PF calculation as three steps:</p>
            <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-[15px]">
              <li>Take your balance for the month.</li>
              <li>Multiply by 8.25% and divide by 12.</li>
              <li>Add the figure to a running interest total, which is credited to your account at year end.</li>
            </ol>
            <p>
              Once credited, last year&apos;s interest also earns interest in the following year. This is why the
              compound interest calculator PF effect is strong over many years. A small increase in your contribution
              early on makes a big difference later, which is a good reason to think about VPF.
            </p>
          </section>

          <section id="epf-maturity-increment" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              EPF Maturity Calculator With Existing Balance and Increment
            </h3>
            <p>
              This is where the tool is most useful. Using the screenshot values (age 29, retirement at 58, ₹45,000
              Basic + DA, opening balance ₹3.5 lakh, 12% contribution, 8% yearly hike):
            </p>
            <ul className="list-disc pl-5 space-y-1.5 bg-violet-50/60 border border-violet-200 rounded-xl py-4 pr-4 text-sm sm:text-[15px]">
              <li>Rate assumed constant at 8.25%</li>
              <li>Contribution on full wage, no withdrawals</li>
              <li>Estimated maturity corpus: roughly <strong>₹3.6 crore</strong></li>
            </ul>
            <p>
              That is a nominal figure and does not account for inflation. Even so, it shows how a steady raise and
              long time frame work together. Compare it with the figure your own tool shows, since small method
              differences can change the answer slightly. Use this EPF maturity calculator every year, with your
              updated balance and salary.
            </p>
          </section>

          <section id="epf-excel" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900 flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-violet-700 shrink-0" />
              <span>EPF Interest Calculator in Excel (Monthly and Yearly)</span>
            </h3>
            <p>
              Many people prefer a spreadsheet, and search for an &ldquo;EPF Excel sheet download&rdquo;, an
              &ldquo;EPF calculation sheet in Excel&rdquo;, or an EPF interest calculator in Excel. You can build a
              simple one in ten minutes — or click the <strong>Excel (CSV)</strong> button in our calculator above to
              download your exact monthly schedule directly. It works in Excel 2021 and in Microsoft 365 as well.
            </p>
            <p className="font-semibold text-slate-900">Monthly sheet:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
              <li><strong>Column A:</strong> Month (1 to 12)</li>
              <li><strong>Column B:</strong> Opening balance. For month 1, enter your balance. For later months, use the previous closing balance.</li>
              <li><strong>Column C:</strong> Contribution (employee + employer EPF share)</li>
              <li><strong>Column D:</strong> Interest = <code className="px-1.5 py-0.5 rounded bg-violet-100 text-violet-900 font-mono text-xs">=B2*8.25%/12</code></li>
              <li><strong>Column E:</strong> Closing balance without interest = <code className="px-1.5 py-0.5 rounded bg-violet-100 text-violet-900 font-mono text-xs">=B2+C2</code></li>
            </ul>
            <p>
              At the bottom, total column D for the year&apos;s interest. Add that to the last closing balance for
              your year-end figure.
            </p>
            <p>
              <strong>Yearly sheet:</strong> use one row per year. Opening balance, plus 12 × monthly contribution,
              plus interest. Raise the monthly contribution each year with{' '}
              <code className="px-1.5 py-0.5 rounded bg-violet-100 text-violet-900 font-mono text-xs">=previous*(1+hike%)</code>.
              This gives a long-term projection the same way our tool does.
            </p>
          </section>

          <section id="epf-7q-14b" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              EPF Late Payment Interest and Penalty (7Q and 14B)
            </h3>
            <p>
              This section is for employers and payroll teams who often search for &ldquo;EPF late payment interest
              and penalty calculator in Excel&rdquo; or &ldquo;EPF 7Q and 14B calculation Excel download&rdquo;.
            </p>
            <p>
              If an employer pays PF dues after the due date (the 15th of the following month), two charges can arise:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px]">
              <li><strong>Section 7Q (interest):</strong> 12% per year on the late amount, for the period of delay.</li>
              <li>
                <strong>Section 14B (damages):</strong> as I understand it, 5% a year for a delay under 2 months, 10%
                for 2 to 4 months, 15% for 4 to 6 months and 25% beyond 6 months.
              </li>
            </ul>
            <p className="bg-slate-50/80 border border-slate-200 rounded-xl p-4 text-sm sm:text-[15px]">
              <strong>Illustration:</strong> ₹1,00,000 paid 3 months late means 7Q interest of ₹3,000 (12% × 3/12) and
              damages of ₹2,500 (10% × 3/12). That is <strong>₹5,500 in total</strong>.
            </p>
            <p>
              In Excel, set up columns for the due amount, due date, payment date, months of delay, then use{' '}
              <code className="px-1.5 py-0.5 rounded bg-violet-100 text-violet-900 font-mono text-xs">=amount*12%*months/12</code>{' '}
              for 7Q and a rate lookup for 14B. Please confirm the current rates and the method with EPFO or your
              consultant, because the final amount comes from the EPFO order, and rules can change.
            </p>
          </section>

          <section id="is-epf-taxable" className="scroll-mt-24 space-y-2.5">
            <h3 className="font-display text-xl font-bold text-slate-900">
              Is EPF Interest Taxable?
            </h3>
            <p>
              Mostly no, with one exception. Interest on your own contribution above <strong>₹2.5 lakh</strong> in a
              year (₹5 lakh if there is no employer contribution) is taxable. For most salaried people the limit is
              not a worry, but high earners making VPF contributions should check it.
            </p>
          </section>

          <section id="epf-tips" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              Tips to Get More From Your PF
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
              <li>Check your passbook once a year against this calculator.</li>
              <li>Make sure your UAN is linked with Aadhaar and your KYC is complete.</li>
              <li>
                Avoid early withdrawals. Interest compounds over time (if you must withdraw, read our{' '}
                <a href="/pf-withdrawal-guide" onClick={(e) => nav(e, '/pf-withdrawal-guide')} className={linkCls}>
                  EPF Withdrawal Online
                </a>{' '}
                guide and{' '}
                <a href="/form-15g-pf-withdrawal" onClick={(e) => nav(e, '/form-15g-pf-withdrawal')} className={linkCls}>
                  Form 15G / Form 121
                </a>{' '}
                guide).
              </li>
              <li>Use VPF if you want a steady, low-risk return, and compare it with other options.</li>
            </ul>
          </section>

          <section id="epf-faqs" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-violet-700 shrink-0" />
              <span>FAQs</span>
            </h3>
            <div className="border border-violet-200/80 rounded-xl divide-y divide-violet-100">
              {EPF_GUIDE_FAQS.map((faq, idx) => {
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

          <section id="epf-final-word" className="scroll-mt-24 space-y-2.5">
            <h3 className="font-display text-xl font-bold text-slate-900">Final Word</h3>
            <p>
              A few minutes with an EPF calculator can show you where your retirement fund stands. Enter your current
              balance, set a sensible raise, and see what a higher contribution does. Update the numbers each year
              after the interest is credited.
            </p>
          </section>

          {/* Disclaimer */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <Info className="w-4 h-4 text-violet-700 shrink-0 mt-0.5" />
            <p>
              <strong>Disclaimer:</strong> This calculator gives estimates based on an assumed 8.25% rate. Actual
              interest depends on{' '}
              <a
                href="https://unifiedportal-mem.epfindia.gov.in/memberinterface/"
                target="_blank"
                rel="noopener noreferrer"
                className={linkCls}
              >
                EPFO
              </a>{' '}
              declarations. It is not financial or legal advice. <strong>Last updated: 23 December 2026.</strong>
            </p>
          </div>

          {/* Related Links */}
          <div className="pt-2 border-t border-violet-100">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
              Related Calculators &amp; Tax Guides
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
              <a href="/pf-withdrawal-guide" onClick={(e) => nav(e, '/pf-withdrawal-guide')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">EPF Withdrawal Online</a>
              <a href="/form-15g-pf-withdrawal" onClick={(e) => nav(e, '/form-15g-pf-withdrawal')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">Form 15G (Now Form 121)</a>
              <a href="/tds-calculator" onClick={(e) => nav(e, '/tds-calculator', 'tds', 'salary')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">Salary TDS Calculator</a>
              <a href="/hra-exemption-calculator" onClick={(e) => nav(e, '/hra-exemption-calculator', 'hra')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">HRA Exemption Calculator</a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
