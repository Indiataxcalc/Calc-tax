import React, { useState } from 'react';
import {
  AlertTriangle,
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

interface SalaryTdsGuideArticleProps {
  onNavigate: (path: string, tool?: CalculatorTab, tdsSubTab?: TdsSubTab) => void;
}

const SALARY_TDS_TOC = [
  { id: 'salary-tds-changes', label: 'What Changed From April 2026' },
  { id: 'salary-tds-slabs', label: 'New Tax Regime Slabs for FY 2026-27' },
  { id: 'salary-tds-steps', label: 'How Monthly TDS Is Calculated' },
  { id: 'salary-tds-worked-example', label: 'Worked Example: ₹14,50,000 Annual Salary' },
  { id: 'salary-tds-more-examples', label: 'Income Tax on Salary Examples (New Regime)' },
  { id: 'salary-tds-table', label: 'Monthly TDS Calculator Table (FY 2026-27)' },
  { id: 'salary-tds-excel', label: 'Monthly TDS Calculator in Excel' },
  { id: 'salary-tds-common-searches', label: 'Quick Guide for Common Searches' },
  { id: 'salary-tds-mismatch', label: 'Why Your Payslip TDS Can Differ' },
  { id: 'salary-tds-forms', label: 'Forms and Documents You Should Know' },
  { id: 'salary-tds-interest', label: 'What If TDS Is Late? (TDS Interest)' },
  { id: 'salary-tds-tips', label: 'Tips to Keep TDS Accurate' },
  { id: 'salary-tds-faqs', label: 'Frequently Asked Questions' },
  { id: 'salary-tds-final-word', label: 'Final Word' },
];

const NEW_REGIME_SLABS = [
  { slab: 'Up to ₹4,00,000', rate: 'Nil' },
  { slab: '₹4,00,001 – ₹8,00,000', rate: '5%' },
  { slab: '₹8,00,001 – ₹12,00,000', rate: '10%' },
  { slab: '₹12,00,001 – ₹16,00,000', rate: '15%' },
  { slab: '₹16,00,001 – ₹20,00,000', rate: '20%' },
  { slab: '₹20,00,001 – ₹24,00,000', rate: '25%' },
  { slab: 'Above ₹24,00,000', rate: '30%' },
];

const MONTHLY_TDS_TABLE = [
  { gross: '₹12,75,000', yearly: 'Nil', monthly: 'Nil' },
  { gross: '₹13,00,000', yearly: '₹26,000', monthly: '₹2,167' },
  { gross: '₹14,50,000', yearly: '₹89,700', monthly: '₹7,475' },
  { gross: '₹18,00,000', yearly: '₹1,50,800', monthly: '₹12,567' },
  { gross: '₹20,00,000', yearly: '₹1,92,400', monthly: '₹16,033' },
  { gross: '₹25,00,000', yearly: '₹3,19,800', monthly: '₹26,650' },
];

const SALARY_TDS_FAQS = [
  {
    q: '1. Is TDS the same as my final tax?',
    a: 'No. TDS is tax deducted in advance. Your final liability is worked out when you file your ITR, and any excess deduction is refunded.',
  },
  {
    q: '2. Does the 87A rebate reduce my monthly TDS?',
    a: 'Yes. Employers include it in the yearly estimate. If your taxable income is up to ₹12 lakh, your tax is nil, so monthly TDS is nil too. Just above ₹12 lakh, marginal relief limits your tax to the income earned above ₹12 lakh.',
  },
  {
    q: '3. Why is my TDS higher than the calculator shows?',
    a: 'Check for a bonus or arrears, other income, a wrong regime, a missing declaration or a PAN problem. Ask for the tax computation sheet. If too much is deducted, you get it back as a refund in your ITR.',
  },
  {
    q: '4. Which law applies to salary paid before April 2026?',
    a: 'Salary for FY 2025-26 and earlier follows the Income-tax Act, 1961 (Section 192). The 2025 Act applies from the year starting 1 April 2026. Your ITR for FY 2025-26 still uses the old sections.',
  },
  {
    q: '5. What is Form 130?',
    a: 'It is the new salary TDS certificate that replaces Form 16. It shows your salary, deductions and tax deducted for the year. Match it with Form 26AS before filing.',
  },
  {
    q: '6. Can I choose the old regime instead?',
    a: 'Yes. Tell your employer, and submit your deduction proofs. Old regime slabs are nil up to ₹2.5 lakh, then 5%, 20% and 30%, with a ₹50,000 standard deduction. You can still switch regimes when you file your ITR.',
  },
  {
    q: '7. Is this calculator’s result final?',
    a: 'No. It is an estimate based on standard assumptions. Your employer’s payroll calculation, bonus, other income and exemptions can change the final TDS.',
  },
];

export const SalaryTdsGuideArticle: React.FC<SalaryTdsGuideArticleProps> = ({ onNavigate }) => {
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
              <span>New Tax Regime Guide</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-violet-700 font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              <span>Last updated: 23 December 2026</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>FY 2026-27 (AY 2027-28)</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            TDS Calculator on Salary for FY 2026-27: Monthly TDS Under the New Tax Regime
          </h2>
        </header>

        <div className="px-6 sm:px-8 py-6 space-y-8 text-slate-700 leading-relaxed text-[15px] sm:text-base">
          {/* Preserved Existing Image */}
          <figure className="overflow-hidden rounded-xl border border-violet-200/80 bg-violet-50/40">
            <img
              src="/assets/tds-new-regime-2027.webp"
              alt="TDS Calculator India – New Tax Regime FY 2026-27 (AY 2027-28) with ₹12,75,000 Tax-Free & ₹75,000 Standard Deduction"
              width={1200}
              height={670}
              loading="lazy"
              decoding="async"
              className="w-full h-auto object-cover block"
            />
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
              {SALARY_TDS_TOC.map((item, idx) => (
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

          {/* Intro & Quick Answer */}
          <section className="space-y-4">
            <p>
              Wondering how much tax your employer will cut from your salary this year? A salary TDS calculator gives
              you a quick monthly estimate for <strong>FY 2026-27</strong> (assessed in <strong>AY 2027-28</strong>).
              This guide shows how the number is worked out, with examples you can check by hand, so you can spot a
              wrong deduction on your payslip early.
            </p>
            <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-4 sm:p-5 flex gap-3">
              <Info className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <p className="text-sm sm:text-[15px] text-emerald-950">
                <strong>Quick answer:</strong> under the new regime, there is no tax up to{' '}
                <strong>₹12 lakh</strong> of taxable income, which means no TDS up to a gross salary of{' '}
                <strong>₹12.75 lakh</strong>. Above that, monthly TDS is your estimated yearly tax divided by the
                months left in the year.
              </p>
            </div>
          </section>

          {/* What Changed */}
          <section id="salary-tds-changes" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">What Changed From April 2026</h3>
            <p>
              The Income-tax Act, 2025 replaced the 1961 Act, and salary TDS now falls under{' '}
              <strong>Section 392</strong> instead of Section 192. If you searched for a &ldquo;TDS calculator on
              salary 192b&rdquo;, note that there is no separate 192B for salary. The rule is Section 392 (earlier
              192), and this calculator covers it. Budget 2026 made no change to slab rates, so the rates are the same
              as last year.
            </p>
          </section>

          {/* Slabs */}
          <section id="salary-tds-slabs" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              New Tax Regime Slabs for FY 2026-27
            </h3>
            <div className="overflow-x-auto border border-violet-200 rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-violet-50 border-b border-violet-200 text-violet-950">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold">Taxable income</th>
                    <th className="py-2.5 px-4 font-semibold text-right">Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-violet-100">
                  {NEW_REGIME_SLABS.map((row) => (
                    <tr key={row.slab} className="hover:bg-violet-50/40">
                      <td className="py-2.5 px-4 text-slate-800 font-medium tabular-nums">{row.slab}</td>
                      <td className="py-2.5 px-4 text-right font-mono font-semibold text-violet-800 tabular-nums">
                        {row.rate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              The new regime is the default, and you must tell your employer if you want the old one. It gives a{' '}
              <strong>₹75,000 standard deduction</strong> and a rebate of up to <strong>₹60,000</strong> (earlier
              Section 87A). So taxable income up to ₹12 lakh pays no tax. Together with the standard deduction, a gross
              salary of <strong>₹12.75 lakh</strong> is effectively tax-free. A <strong>4% cess</strong> is added to
              the tax, and a surcharge applies at very high incomes (above ₹50 lakh).
            </p>
          </section>

          {/* How Monthly TDS Is Calculated */}
          <section id="salary-tds-steps" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">How Monthly TDS Is Calculated</h3>
            <p>Your employer follows these steps:</p>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>
                <strong>Net taxable income</strong> = gross salary − ₹75,000 standard deduction − eligible exemptions
              </li>
              <li>
                <strong>Annual tax</strong> = tax slab by slab, less the rebate if eligible
              </li>
              <li>
                <strong>Total payable</strong> = annual tax + 4% cess
              </li>
              <li>
                <strong>Monthly TDS</strong> = (total payable − TDS already cut this year) ÷ months remaining
              </li>
            </ol>
            <p>
              Step 4 matters if you join mid-year or get a raise or bonus. The tax is spread over the months left, so
              later months can have a higher TDS.
            </p>
          </section>

          {/* Worked Example 14.5L */}
          <section id="salary-tds-worked-example" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              Worked Example: ₹14,50,000 Annual Salary
            </h3>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-2 text-sm sm:text-[15px]">
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Net taxable income: ₹14,50,000 − ₹75,000 = ₹13,75,000</li>
                <li>Slab tax: ₹20,000 (5% band) + ₹40,000 (10% band) + ₹26,250 (15% on ₹1,75,000) = ₹86,250</li>
                <li>Cess at 4%: ₹3,450</li>
                <li>Total tax: ₹89,700 a year</li>
                <li className="font-bold text-violet-900">Monthly TDS: ₹89,700 ÷ 12 = ₹7,475</li>
              </ul>
            </div>
          </section>

          {/* More Examples */}
          <section id="salary-tds-more-examples" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              How to Calculate Income Tax on Salary With Example (New Regime)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-4 space-y-1.5">
                <h4 className="font-display font-bold text-slate-900">Example A: ₹10 lakh gross</h4>
                <p>
                  Taxable ₹9.25 lakh. Slab tax is ₹20,000 + ₹12,500 = ₹32,500, fully covered by the rebate.{' '}
                  <strong>TDS is nil.</strong>
                </p>
              </div>
              <div className="bg-violet-50/60 border border-violet-200 rounded-xl p-4 space-y-1.5">
                <h4 className="font-display font-bold text-slate-900">Example B: ₹13 lakh gross (marginal relief)</h4>
                <p>
                  Taxable ₹12.25 lakh. Slab tax would be ₹63,750, but the tax cannot be more than the income above
                  ₹12 lakh, which is ₹25,000. Add 4% cess to get ₹26,000 a year, or{' '}
                  <strong>about ₹2,167 a month.</strong> Many calculators miss this and show a much higher figure.
                </p>
              </div>
              <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-4 space-y-1.5">
                <h4 className="font-display font-bold text-slate-900">Example C: ₹20 lakh gross</h4>
                <p>
                  Taxable ₹19.25 lakh. Slab tax is ₹1,85,000, cess is ₹7,400, and the total is ₹1,92,400. That is{' '}
                  <strong>about ₹16,033 a month.</strong>
                </p>
              </div>
            </div>
          </section>

          {/* Monthly TDS Table */}
          <section id="salary-tds-table" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              Monthly TDS Calculator Table (New Regime, FY 2026-27)
            </h3>
            <p>
              This table answers the common search for a TDS calculator on monthly salary in India. It assumes a full
              year, only the standard deduction, no surcharge and a resident individual.
            </p>
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-900">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold">Gross annual salary</th>
                    <th className="py-2.5 px-4 font-semibold text-right">Yearly tax (with cess)</th>
                    <th className="py-2.5 px-4 font-semibold text-right">Monthly TDS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  {MONTHLY_TDS_TABLE.map((row) => (
                    <tr key={row.gross} className="hover:bg-violet-50/30">
                      <td className="py-2.5 px-4 font-medium text-slate-900">{row.gross}</td>
                      <td className="py-2.5 px-4 text-right text-slate-700">{row.yearly}</td>
                      <td className="py-2.5 px-4 text-right font-semibold text-violet-800">{row.monthly}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600">
              Your actual figure can differ if you have other income, a bonus or exemptions.
            </p>
          </section>

          {/* Excel Formula */}
          <section id="salary-tds-excel" className="scroll-mt-24 space-y-3">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-emerald-700 shrink-0" />
              <h3 className="font-display text-xl font-bold text-slate-900">
                Monthly TDS Calculator in Excel (New Tax Regime)
              </h3>
            </div>
            <p>
              If you prefer a spreadsheet, put your taxable income in cell <strong>T</strong> and use:
            </p>
            <div className="space-y-3 text-sm">
              <div className="bg-slate-900 text-slate-100 rounded-xl p-4 overflow-x-auto">
                <div className="text-emerald-300 text-xs font-semibold mb-1">1. Slab tax</div>
                <code className="font-mono text-xs sm:text-[13px] whitespace-pre-wrap break-all">
                  =0.05*MAX(0,MIN(T,800000)-400000)+0.1*MAX(0,MIN(T,1200000)-800000)+0.15*MAX(0,MIN(T,1600000)-1200000)+0.2*MAX(0,MIN(T,2000000)-1600000)+0.25*MAX(0,MIN(T,2400000)-2000000)+0.3*MAX(0,T-2400000)
                </code>
              </div>
              <div className="bg-slate-900 text-slate-100 rounded-xl p-4 overflow-x-auto">
                <div className="text-emerald-300 text-xs font-semibold mb-1">2. Rebate with marginal relief</div>
                <code className="font-mono text-xs sm:text-[13px]">
                  =IF(T&lt;=1200000,0,MIN(slab_tax,T-1200000))
                </code>
              </div>
              <div className="bg-slate-900 text-slate-100 rounded-xl p-4 overflow-x-auto">
                <div className="text-emerald-300 text-xs font-semibold mb-1">3. Cess and monthly TDS</div>
                <code className="font-mono text-xs sm:text-[13px]">=result*1.04/12</code>
              </div>
            </div>
            <p className="text-sm text-slate-600">
              This sheet ignores surcharge, so use our online tool for high incomes.
            </p>
          </section>

          {/* Common Searches */}
          <section id="salary-tds-common-searches" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              TDS Calculator on Salary: A Quick Guide for Common Searches
            </h3>
            <p>
              If you searched for a salary TDS calculator, a monthly TDS calculator, a TDS calculator for the new tax
              regime, or a TDS calculator for FY 2026-27, the method is the same on this page. Enter your annual gross,
              apply the standard deduction, work out slab tax and cess, and divide by the remaining months. A general
              &ldquo;TDS calculator&rdquo; that multiplies an amount by a rate works for{' '}
              <a
                href="/tds-on-rent-calculator"
                onClick={(e) => nav(e, '/tds-on-rent-calculator', 'tds', 'rent')}
                className={linkCls}
              >
                rent
              </a>{' '}
              or{' '}
              <a
                href="/tds-on-fd-calculator"
                onClick={(e) => nav(e, '/tds-on-fd-calculator', 'tds', 'fd')}
                className={linkCls}
              >
                FD interest
              </a>
              , not for salary, because salary TDS depends on your full-year estimate.
            </p>
          </section>

          {/* Payslip Diff */}
          <section id="salary-tds-mismatch" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              Why Your Payslip TDS Can Differ From the Calculator
            </h3>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>You joined mid-year, or got a raise or bonus.</li>
              <li>Your employer applied the old regime by mistake, or you picked it.</li>
              <li>You gave details of other income or a previous job.</li>
              <li>Arrears were paid in one month.</li>
              <li>PAN is missing or wrong. This can lead to a higher deduction rate.</li>
            </ul>
            <p>Ask HR for your tax computation sheet and compare it with this page.</p>
          </section>

          {/* Forms */}
          <section id="salary-tds-forms" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              Forms and Documents You Should Know
            </h3>
            <div className="bg-violet-50/50 border border-violet-200 rounded-xl p-4 sm:p-5">
              <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px]">
                <li>
                  <strong>Form 124:</strong> your investment and HRA declaration (earlier Form 12BB).
                </li>
                <li>
                  <strong>Form 130:</strong> the annual salary TDS certificate. Form 130 replaces Form 16. The first
                  one, for tax year 2026-27, will be issued by 15 June 2027.
                </li>
              </ul>
            </div>
          </section>

          {/* TDS Interest */}
          <section id="salary-tds-interest" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              TDS Interest Calculator: What If TDS Is Late?
            </h3>
            <p>
              Employers who deduct or deposit late pay interest. As per the earlier rules, it was{' '}
              <strong>1% a month</strong> for late deduction and <strong>1.5% a month</strong> for late deposit.
              Please confirm the current rates under the 2025 Act. For you as an employee, check that the deduction
              appears in your Form 26AS and AIS on the{' '}
              <a
                href="https://www.incometax.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className={linkCls}
              >
                Income Tax e-Filing portal
              </a>
              .
            </p>
          </section>

          {/* Tips */}
          <section id="salary-tds-tips" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">Tips to Keep TDS Accurate</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-violet-600 shrink-0 mt-1" />
                <span>Share your income and declarations early in the year.</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-violet-600 shrink-0 mt-1" />
                <span>Tell HR about a job change or a second income.</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-violet-600 shrink-0 mt-1" />
                <span>Recheck once after any bonus or raise.</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-violet-600 shrink-0 mt-1" />
                <span>Compare the old and new regime once a year before you choose.</span>
              </li>
            </ul>
          </section>

          {/* FAQs */}
          <section id="salary-tds-faqs" className="scroll-mt-24 space-y-3">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-violet-700 shrink-0" />
              <h3 className="font-display text-xl font-bold text-slate-900">Frequently Asked Questions</h3>
            </div>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {SALARY_TDS_FAQS.map((item, idx) => {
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
          <section id="salary-tds-final-word" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">Final Word</h3>
            <p>
              Use the calculator at the start of the year, and again after any raise or job change. If your payslip
              TDS looks off, compare it with the table above, then ask HR for the working. For complex income, such as
              ESOPs or foreign income, talk to a CA.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href="/hra-exemption-calculator"
                onClick={(e) => nav(e, '/hra-exemption-calculator', 'hra')}
                className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 text-xs sm:text-sm font-medium hover:bg-violet-100 transition-colors"
              >
                HRA Exemption Calculator
              </a>
              <a
                href="/tds-on-fd-calculator"
                onClick={(e) => nav(e, '/tds-on-fd-calculator', 'tds', 'fd')}
                className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 text-xs sm:text-sm font-medium hover:bg-violet-100 transition-colors"
              >
                TDS on FD Interest
              </a>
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
            </div>
          </section>

          {/* Disclaimer */}
          <footer className="pt-4 border-t border-slate-200 flex gap-2.5 text-xs sm:text-sm text-slate-600">
            <ShieldCheck className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
            <p>
              <strong>Disclaimer:</strong> This content is general information, not tax advice. Rates and rules are
              based on Budget 2026 and the Income-tax Act, 2025, and should be checked against official sources before
              filing. <em>Last updated: 23 December 2026.</em>
            </p>
          </footer>
        </div>
      </div>
    </article>
  );
};
