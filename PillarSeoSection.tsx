import React, { useState } from 'react';
import {
  BookOpen,
  Calendar,
  ChevronDown,
  FileSpreadsheet,
  Info,
  List,
  ShieldCheck,
} from 'lucide-react';
import { CalculatorTab, TdsSubTab } from './Header';

interface PillarSeoSectionProps {
  onNavigate?: (path: string, tool?: CalculatorTab, tdsSubTab?: TdsSubTab) => void;
}

const TOC_ITEMS = [
  { id: 'what-is-tds-salary', label: 'What Is TDS on Salary, and Which Section Applies?' },
  { id: 'how-calculator-works', label: 'How the Salary TDS Calculator Works' },
  { id: 'new-regime-slabs', label: 'New Regime Slabs and Rebate for FY 2026-27' },
  { id: 'old-regime-slabs', label: 'Old Regime Slabs (If You Opt Out)' },
  { id: 'salary-tds-examples', label: 'How to Calculate TDS on Salary With Example' },
  { id: 'tds-salary-limit', label: 'TDS on Salary Limit: When Does Deduction Start?' },
  { id: 'salary-tds-excel', label: 'Salary TDS Calculator Excel: Build Your Own' },
  { id: 'tds-interest-calculator', label: 'TDS Interest Calculator: Late Deduction and Deposit' },
  { id: 'forms-old-new', label: 'Forms You Should Know (Old Name → New Name)' },
  { id: 'reduce-salary-tds', label: 'Smart Ways to Reduce Salary TDS Legally' },
  { id: 'salary-tds-faqs', label: 'FAQs: Common Salary TDS Problems and Fixes' },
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

const SALARY_TDS_FAQS = [
  {
    question: '1. My employer deducted too much TDS. What should I do?',
    answer:
      'Check which regime the employer applied. Then submit the right declaration with proofs, or tell payroll about previous-job TDS. If the excess is already deducted, you will get it back as a refund when you file your ITR.',
  },
  {
    question: '2. My salary is ₹45,000 a month, but TDS is being cut. Why?',
    answer:
      'Under the new regime, this income should have nil TDS. Look for the old regime selected by mistake, a bonus or arrears, or other income added to your estimate. Ask HR for your tax computation sheet.',
  },
  {
    question: '3. I changed jobs mid-year and TDS looks doubled. How do I fix it?',
    answer:
      "Give your new employer the previous employer's salary and TDS details. If you did not, the new payroll may treat your salary as starting from zero. Any extra tax is refundable through your ITR.",
  },
  {
    question: '4. Which regime does my employer use if I say nothing?',
    answer:
      'The new regime, as it is the default. If you want the old regime, you have to tell your employer. You can still switch at the time of filing your return.',
  },
  {
    question: '5. My TDS is not showing in Form 26AS or AIS. What next?',
    answer:
      'First check that your PAN is correct on payroll. Then ask whether the employer deposited the tax and filed the quarterly return. Credits only appear after the return is filed. If it stays missing, write to the employer with your payslips.',
  },
  {
    question: '6. Is TDS deducted if my income is below the taxable limit?',
    answer:
      'No. If your estimated tax is nil, no TDS is deducted. For FD or PF income, use Form 121 to avoid TDS.',
  },
];

export const PillarSeoSection: React.FC<PillarSeoSectionProps> = ({ onNavigate }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const nav = (
    e: React.MouseEvent,
    path: string,
    tool?: CalculatorTab,
    sub?: TdsSubTab
  ) => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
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
    <article className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <section className="bg-white border border-violet-200/80 rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(109,40,217,0.05)]">
        {/* Title Banner (Kept As It Is) */}
        <div className="px-6 sm:px-8 lg:px-10 pt-6 sm:pt-8 pb-5 border-b border-violet-100 bg-gradient-to-r from-violet-50/80 via-white to-violet-50/40">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-600 mb-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800 font-semibold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Tax Guide</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-violet-700 font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              <span>Last updated: December 2026</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>FY 2026-27 (AY 2027-28)</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            Salary TDS Calculator India 2027: Monthly TDS for FY 2026-27
          </h2>
        </div>

        {/* Body */}
        <div className="px-6 sm:px-8 lg:px-10 py-6 sm:py-8">
          <div className="max-w-3xl space-y-8 text-slate-700 leading-relaxed text-[15px] sm:text-base">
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

            {/* Intro & Quick Answer */}
            <div className="space-y-4">
              <p className="text-slate-800 text-base sm:text-[17px] leading-relaxed">
                Every month your payslip shows a TDS line, and most people never check it. A wrong figure means either
                a smaller take-home pay or a long wait for a refund. Our{' '}
                <a
                  href="/tds-on-salary-calculator"
                  onClick={(e) => nav(e, '/tds-on-salary-calculator', 'tds', 'salary')}
                  className={linkCls}
                >
                  salary TDS calculator
                </a>{' '}
                shows what your employer should deduct for FY 2026-27. This guide also explains the working behind it,
                so you can verify the number yourself.
              </p>

              <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-4 sm:p-5 flex items-start gap-2.5 text-sm sm:text-[15px] text-emerald-950">
                <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <p>
                  <strong>Quick answer:</strong> under the new regime, a salaried person with taxable income up to ₹12
                  lakh pays no tax after the rebate. Employers use this to deduct nil TDS up to ₹12.75 lakh gross
                  salary.
                </p>
              </div>
            </div>

            {/* Section 1 */}
            <section id="what-is-tds-salary" className="scroll-mt-24 space-y-3">
              <h3 className="font-display text-xl font-bold text-slate-900">
                What Is TDS on Salary, and Which Section Applies?
              </h3>
              <p>
                TDS on salary means your employer estimates your full-year tax and deducts it in monthly parts. Under
                the Income-tax Act, 2025, this is <strong>Section 392</strong>, which replaces Section 192. The Income
                Tax Department has clarified that salary TDS for Tax Year 2026-27 falls under Section 392(1).
              </p>
              <p>
                Many people search for &ldquo;TDS calculator on salary 192B&rdquo;. There is no separate 192B for
                salary. The rule is Section 192 (old) or Section 392 (new), so this calculator covers both. You can
                also check all sections in our{' '}
                <a
                  href="/tds-rates-2026-27"
                  onClick={(e) => nav(e, '/tds-rates-2026-27')}
                  className={linkCls}
                >
                  TDS Rates Chart FY 2026-27
                </a>
                .
              </p>
            </section>

            {/* Section 2 */}
            <section id="how-calculator-works" className="scroll-mt-24 space-y-3">
              <h3 className="font-display text-xl font-bold text-slate-900">
                How the Salary TDS Calculator Works
              </h3>
              <ol className="list-decimal pl-5 space-y-2 bg-violet-50/60 border border-violet-200 rounded-xl py-4 pr-4 text-sm sm:text-[15px]">
                <li>Enter your gross annual salary, including bonus and allowances.</li>
                <li>Choose the new or old regime.</li>
                <li>Add deductions you have declared (these matter only in the old regime).</li>
                <li>The tool subtracts the standard deduction.</li>
                <li>It applies slab rates, then adds 4% cess.</li>
                <li>It divides the yearly tax by 12 to give your monthly TDS.</li>
              </ol>
              <p>If you join mid-year, the tax is spread over the remaining months, not all 12.</p>
            </section>

            {/* Section 3 */}
            <section id="new-regime-slabs" className="scroll-mt-24 space-y-3.5">
              <h3 className="font-display text-xl font-bold text-slate-900">
                New Regime Slabs and Rebate for FY 2026-27
              </h3>
              <p>Budget 2026 made no change to slab rates, so the FY 2025-26 rates continue. The new regime is the default.</p>

              <div className="border border-violet-200 rounded-xl overflow-hidden">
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
                Rates apply slab by slab, not on your whole income. The standard deduction under the new regime is
                ₹75,000, and the effective tax-free limit is ₹12.75 lakh of gross salary. Cess is 4% on the tax, and
                a surcharge applies at very high incomes.
              </p>
            </section>

            {/* Section 4 */}
            <section id="old-regime-slabs" className="scroll-mt-24 space-y-3">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Old Regime Slabs (If You Opt Out)
              </h3>
              <p>
                You can choose the old regime and tell your employer. Slabs are nil up to ₹2.5 lakh, 5% up to ₹5 lakh,
                20% up to ₹10 lakh and 30% above. The standard deduction is ₹50,000, and you can claim{' '}
                <a
                  href="/hra-exemption-calculator"
                  onClick={(e) => nav(e, '/hra-exemption-calculator', 'hra')}
                  className={linkCls}
                >
                  HRA
                </a>
                , 80C, home loan interest and similar deductions. The standard deduction is ₹75,000 in the new regime
                and ₹50,000 in the old.
              </p>
            </section>

            {/* Section 5 */}
            <section id="salary-tds-examples" className="scroll-mt-24 space-y-4">
              <h3 className="font-display text-xl font-bold text-slate-900">
                How to Calculate TDS on Salary With Example
              </h3>

              <div className="space-y-3">
                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-display font-bold text-slate-900 text-[15px] sm:text-base">
                    Example 1: TDS on salary of ₹45,000 per month (new regime)
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm sm:text-[15px]">
                    <li>Annual gross: ₹5,40,000. Less ₹75,000 = ₹4,65,000 taxable.</li>
                    <li>Tax: 5% on ₹65,000 above ₹4 lakh = ₹3,250.</li>
                    <li>The rebate wipes this out. Monthly TDS = ₹0.</li>
                  </ul>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-display font-bold text-slate-900 text-[15px] sm:text-base">
                    Example 2: TDS on salary of ₹25,000 per month
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm sm:text-[15px]">
                    <li>Annual gross: ₹3,00,000. Taxable ₹2,25,000, which is below ₹4 lakh. TDS = ₹0.</li>
                  </ul>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-display font-bold text-slate-900 text-[15px] sm:text-base">
                    Example 3: ₹1,00,000 per month
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm sm:text-[15px]">
                    <li>Gross ₹12,00,000, taxable ₹11,25,000.</li>
                    <li>
                      Tax: ₹20,000 (4–8 lakh) + ₹32,500 (8–11.25 lakh) = ₹52,500, fully covered by the rebate. TDS =
                      ₹0.
                    </li>
                  </ul>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-display font-bold text-slate-900 text-[15px] sm:text-base">
                    Example 4: ₹18 lakh annual salary (new regime)
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm sm:text-[15px]">
                    <li>Taxable: ₹17,25,000.</li>
                    <li>Tax: ₹20,000 + ₹40,000 + ₹60,000 + ₹25,000 = ₹1,45,000. Cess ₹5,800. Total ₹1,50,800.</li>
                    <li>One payroll guide shows the same figure of about ₹12,567 a month for ₹18 lakh.</li>
                  </ul>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-display font-bold text-slate-900 text-[15px] sm:text-base">
                    Example 5: Old vs new at ₹8 lakh
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm sm:text-[15px]">
                    <li>Old regime (no deductions beyond standard): taxable ₹7.5 lakh, tax ₹62,500 plus cess = ₹65,000.</li>
                    <li>New regime: taxable ₹7.25 lakh, tax ₹16,250, cancelled by the rebate = ₹0.</li>
                  </ul>
                </div>
              </div>

              <p>This is why the new regime suits most people without large deductions.</p>
            </section>

            {/* Section 6 */}
            <section id="tds-salary-limit" className="scroll-mt-24 space-y-3">
              <h3 className="font-display text-xl font-bold text-slate-900">
                TDS on Salary Limit: When Does Deduction Start?
              </h3>
              <p>
                There is no fixed monthly limit. TDS starts only when your estimated yearly tax is above nil. Under the
                new regime, that means taxable income above ₹12 lakh. Just above ₹12 lakh, marginal relief means your
                tax cannot exceed the income earned over ₹12 lakh. Bonus, arrears or a second job can push your estimate
                higher mid-year.
              </p>
            </section>

            {/* Section 7 */}
            <section id="salary-tds-excel" className="scroll-mt-24 space-y-3">
              <h3 className="font-display text-xl font-bold text-slate-900 flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-violet-700 shrink-0" />
                <span>Salary TDS Calculator Excel: Build Your Own</span>
              </h3>
              <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-[15px]">
                <li>Put your annual taxable income in cell T.</li>
                <li>
                  Use this slab formula for the new regime:
                  <pre className="mt-2 p-3 rounded-lg bg-slate-900 text-violet-100 text-xs overflow-x-auto font-mono leading-relaxed">
                    =0.05*MAX(0,MIN(T,800000)-400000)+0.1*MAX(0,MIN(T,1200000)-800000)+0.15*MAX(0,MIN(T,1600000)-1200000)+0.2*MAX(0,MIN(T,2000000)-1600000)+0.25*MAX(0,MIN(T,2400000)-2000000)+0.3*MAX(0,T-2400000)
                  </pre>
                </li>
                <li>
                  Apply the rebate with <code className="px-1.5 py-0.5 rounded bg-violet-100 text-violet-900 font-mono text-xs">=IF(T&lt;=1200000,0,tax)</code>.
                </li>
                <li>Add cess: multiply by 1.04.</li>
                <li>Divide by 12 for monthly TDS.</li>
              </ol>
              <p>
                This basic sheet ignores surcharge and marginal relief, so use our{' '}
                <a
                  href="/tds-calculator"
                  onClick={(e) => nav(e, '/tds-calculator', 'tds', 'salary')}
                  className={linkCls}
                >
                  online tool
                </a>{' '}
                for borderline cases.
              </p>
            </section>

            {/* Section 8 */}
            <section id="tds-interest-calculator" className="scroll-mt-24 space-y-3">
              <h3 className="font-display text-xl font-bold text-slate-900">
                TDS Interest Calculator: Late Deduction and Deposit
              </h3>
              <p>
                An employer who deducts late pays interest. As per the earlier rules, it was 1% per month for late
                deduction and 1.5% per month for late deposit, counted from the due date. Salary TDS is generally
                deposited by the 7th of the next month. Please confirm the current interest rates in the Income-tax Act,
                2025.
              </p>
            </section>

            {/* Section 9 */}
            <section id="forms-old-new" className="scroll-mt-24 space-y-3">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Forms You Should Know (Old Name → New Name)
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px]">
                <li>
                  <strong>Form 124 (earlier 12BB):</strong> your investment and{' '}
                  <a
                    href="/hra-exemption-calculator"
                    onClick={(e) => nav(e, '/hra-exemption-calculator', 'hra')}
                    className={linkCls}
                  >
                    HRA
                  </a>{' '}
                  declaration to the employer. The standard deduction needs no separate declaration.
                </li>
                <li>
                  <strong>Form 130 (earlier Form 16):</strong> your annual TDS certificate. The first Form 130, for
                  Tax Year 2026-27, will be issued by 15 June 2027.
                </li>
                <li>
                  <strong>Form 138 (earlier 24Q):</strong> the employer&apos;s quarterly salary TDS return.
                </li>
                <li>
                  <strong>
                    <a
                      href="/form-15g-pf-withdrawal"
                      onClick={(e) => nav(e, '/form-15g-pf-withdrawal')}
                      className={linkCls}
                    >
                      Form 121 (earlier 15G/15H)
                    </a>
                    :
                  </strong>{' '}
                  the nil-TDS declaration, used mainly for{' '}
                  <a
                    href="/pf-withdrawal-guide"
                    onClick={(e) => nav(e, '/pf-withdrawal-guide')}
                    className={linkCls}
                  >
                    PF
                  </a>{' '}
                  and{' '}
                  <a
                    href="/tds-on-fd-calculator"
                    onClick={(e) => nav(e, '/tds-on-fd-calculator', 'tds', 'fd')}
                    className={linkCls}
                  >
                    FD income
                  </a>
                  .
                </li>
              </ul>
            </section>

            {/* Section 10 */}
            <section id="reduce-salary-tds" className="scroll-mt-24 space-y-3">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Smart Ways to Reduce Salary TDS Legally
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
                <li>Submit Form 124 early in the year, not in March.</li>
                <li>
                  Share details of other income (such as{' '}
                  <a
                    href="/tds-on-fd-calculator"
                    onClick={(e) => nav(e, '/tds-on-fd-calculator', 'tds', 'fd')}
                    className={linkCls}
                  >
                    FD interest
                  </a>{' '}
                  or{' '}
                  <a
                    href="/tds-on-rent-calculator"
                    onClick={(e) => nav(e, '/tds-on-rent-calculator', 'tds', 'rent')}
                    className={linkCls}
                  >
                    rent
                  </a>
                  ) or a previous job so TDS is not wrongly high.
                </li>
                <li>Compare both regimes once a year before choosing.</li>
                <li>Do not rely on TDS alone. Check your final liability when you file your ITR.</li>
              </ul>
            </section>

            {/* Section 11: FAQs */}
            <section id="salary-tds-faqs" className="scroll-mt-24 space-y-3">
              <h3 className="font-display text-xl font-bold text-slate-900">
                FAQs: Common Salary TDS Problems and Fixes
              </h3>
              <div className="bg-white border border-violet-200/80 rounded-xl divide-y divide-violet-100">
                {SALARY_TDS_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.question}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-violet-50/50 transition-colors"
                      >
                        <h4 className="font-display text-sm sm:text-base font-semibold text-slate-900">
                          {faq.question}
                        </h4>
                        <ChevronDown
                          className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-violet-700' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Editorial Note */}
            <div className="bg-violet-50/70 border border-violet-200 rounded-xl p-4 flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <Info className="w-4 h-4 text-violet-700 shrink-0 mt-0.5" />
              <p>
                This is general information, not tax advice. Always verify current rules on the official{' '}
                <a
                  href="https://www.incometaxindia.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkCls}
                >
                  Income Tax Department portal
                </a>{' '}
                or with a qualified tax professional.
              </p>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};
