import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Calendar,
  ChevronDown,
  HelpCircle,
  Info,
  List,
  ShieldCheck,
} from 'lucide-react';
import { CalculatorTab, TdsSubTab } from './Header';

interface TdsOnFdGuideArticleProps {
  onNavigate: (path: string, tool?: CalculatorTab, tdsSubTab?: TdsSubTab) => void;
}

const FD_TDS_TOC_ITEMS = [
  { id: 'fd-tds-limit', label: 'TDS on FD Interest Limit for FY 2026-27' },
  { id: 'fd-tds-rate', label: 'TDS Rate on FD Interest' },
  { id: 'fd-10-20-lakh', label: 'TDS on a ₹10 Lakh FD and a ₹20 Lakh FD' },
  { id: 'fd-tds-steps', label: 'TDS on FD Interest Calculator: Step by Step' },
  { id: 'fd-tds-seniors', label: 'TDS on FD Interest for Senior Citizens' },
  { id: 'fd-tds-categories', label: 'TDS for Individuals, Women and Companies' },
  { id: 'post-office-fd', label: 'Post Office FD (TD): Rules, Rates & Limit' },
  { id: 'avoid-tds-form-121', label: 'How to Avoid TDS on FD Interest (Form 121)' },
  { id: 'fd-tds-refund', label: 'Can TDS on FD Be Refunded?' },
  { id: 'fd-common-searches', label: 'Quick Summary for Common Searches' },
  { id: 'fd-late-tds', label: 'What If TDS Is Deducted Late?' },
  { id: 'fd-mistakes', label: 'Common Mistakes to Avoid' },
  { id: 'fd-faqs', label: 'FAQs' },
  { id: 'fd-final-word', label: 'Final Word' },
];

const FD_TDS_FAQS = [
  {
    q: '1. The bank cut TDS, but I think my interest is below the limit. Why?',
    a: 'The bank counts interest on all your deposits, including RDs, across all its branches. Ask for a statement of interest and TDS. Also check that your PAN is correctly linked.',
  },
  {
    q: '2. I have FDs in three banks, each below the limit. Do I pay TDS?',
    a: 'No TDS is deducted if each bank stays under the limit. The interest is still taxable, so declare it in your ITR and pay advance tax if your slab is above 10%.',
  },
  {
    q: '3. I gave Form 121, but TDS was still cut. What now?',
    a: 'Ask the bank for a refund, or claim it in your ITR. Late submission, a PAN mismatch or an income estimate above the limit are the usual reasons.',
  },
  {
    q: '4. Does TDS apply to a cumulative FD that pays nothing until maturity?',
    a: 'Yes. Banks deduct TDS each year as interest accrues, even on cumulative deposits. Plan for it before maturity.',
  },
  {
    q: '5. Can I split a big FD to avoid TDS?',
    a: 'Not within the same bank, since interest is added together. Spreading it across banks avoids TDS, but not tax. If you are eligible, Form 121 is the cleaner way.',
  },
  {
    q: '6. Does a post office FD attract TDS the same way?',
    a: 'Yes, above ₹50,000 (₹1,00,000 for seniors) a year. Counting is usually done together for your deposits with the post office. Confirm at your branch.',
  },
];

export const TdsOnFdGuideArticle: React.FC<TdsOnFdGuideArticleProps> = ({ onNavigate }) => {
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
              <span>Banking &amp; FD Guide</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-violet-700 font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              <span>Last updated: 23 December 2026</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>FY 2026-27 (AY 2027-28)</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            TDS on FD Interest 2027: Limit, Rate, Calculator and How to Avoid It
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
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {FD_TDS_TOC_ITEMS.map((item, idx) => (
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
              Last March, a reader called us after her bank cut <strong>₹6,500</strong> from her FD interest. She was
              sure the interest was &ldquo;too small&rdquo; for TDS. It was not, and the rule that caught her out is
              the same one many people miss. This guide explains TDS on FD interest for{' '}
              <strong>FY 2026-27 (AY 2027-28)</strong> in plain words, with real examples and the post office rules
              too.
            </p>
            <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-4 sm:p-5 flex gap-3">
              <Info className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <p className="text-sm sm:text-[15px] text-emerald-950">
                <strong>Quick answer:</strong> banks and post offices deduct <strong>10% TDS</strong> once your yearly
                FD interest crosses <strong>₹50,000</strong> (<strong>₹1,00,000</strong> for senior citizens). Without
                PAN, the rate is <strong>20%</strong>.
              </p>
            </div>
          </section>

          {/* Limit Table */}
          <section id="fd-tds-limit" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              TDS on FD Interest Limit for FY 2026-27: How Much Interest Is TDS Free?
            </h3>
            <p>TDS is deducted only if the interest paid to you in a year crosses the limit:</p>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-900">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Depositor</th>
                    <th className="px-4 py-3 font-semibold text-right">TDS-free limit (per bank, per year)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="px-4 py-3">General individual (including women below 60)</td>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums">₹50,000</td>
                  </tr>
                  <tr className="bg-violet-50/30">
                    <td className="px-4 py-3">Senior citizen (60+)</td>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums">₹1,00,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The limit counts all your deposits with the same bank, including RDs. Branches do not matter. At an
              assumed 7% rate, ₹50,000 of interest comes from about <strong>₹7.1 lakh</strong> of FDs, and ₹1 lakh
              comes from about <strong>₹14.3 lakh</strong>. Those are rough guides, since actual rates vary.
            </p>
            <p className="font-medium text-slate-900">
              &ldquo;TDS free&rdquo; does not mean &ldquo;tax free&rdquo;. Your FD interest is still added to your
              income and taxed at your slab rate.
            </p>
          </section>

          {/* TDS Rate */}
          <section id="fd-tds-rate" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">TDS Rate on FD Interest</h3>
            <p>
              The TDS rate on FD interest is <strong>10% with PAN</strong> and <strong>20% without PAN</strong>. Once
              the limit is crossed, TDS applies to the <strong>whole interest</strong>, not only to the part above the
              limit. For FY 2026-27 the section is <strong>Section 393</strong> of the Income-tax Act, 2025, which
              replaced Section 194A.
            </p>
          </section>

          {/* 10 Lakh & 20 Lakh Examples */}
          <section id="fd-10-20-lakh" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              How Much TDS on a 10 Lakh FD and a 20 Lakh FD?
            </h3>
            <p>Here are two examples at an assumed 7% yearly rate (simple, for illustration):</p>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-900">
                  <tr>
                    <th className="px-4 py-3 font-semibold">FD amount</th>
                    <th className="px-4 py-3 font-semibold text-right">Yearly interest</th>
                    <th className="px-4 py-3 font-semibold text-right">TDS (general)</th>
                    <th className="px-4 py-3 font-semibold text-right">TDS (senior)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  <tr>
                    <td className="px-4 py-3 font-medium">₹10 lakh</td>
                    <td className="px-4 py-3 text-right">₹70,000</td>
                    <td className="px-4 py-3 text-right font-semibold text-violet-800">₹7,000</td>
                    <td className="px-4 py-3 text-right font-semibold text-emerald-700">Nil</td>
                  </tr>
                  <tr className="bg-violet-50/30">
                    <td className="px-4 py-3 font-medium">₹20 lakh</td>
                    <td className="px-4 py-3 text-right">₹1,40,000</td>
                    <td className="px-4 py-3 text-right font-semibold text-violet-800">₹14,000</td>
                    <td className="px-4 py-3 text-right font-semibold text-violet-800">₹14,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              On a ₹10 lakh FD, a senior citizen&apos;s interest of ₹70,000 stays below ₹1,00,000, so there is no TDS.
              On a ₹20 lakh FD, both categories cross their limit. Banks pay slightly more because of quarterly
              compounding, so the real TDS may be a bit higher.
            </p>
          </section>

          {/* Step-by-Step */}
          <section id="fd-tds-steps" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              TDS on FD Interest Calculator: Step by Step (SBI, HDFC and Others)
            </h3>
            <p>Our TDS on FD interest calculator does this in seconds. To do it by hand:</p>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>Add the total interest from all FDs and RDs in one bank for the year.</li>
              <li>Pick your limit: ₹50,000 or ₹1,00,000.</li>
              <li>If interest is above the limit, multiply the full interest by 10% (20% without PAN).</li>
              <li>
                If you have given a valid{' '}
                <a
                  href="/form-15g-pf-withdrawal"
                  onClick={(e) => nav(e, '/form-15g-pf-withdrawal')}
                  className={linkCls}
                >
                  Form 121
                </a>
                , TDS is nil.
              </li>
            </ol>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm sm:text-[15px]">
              <strong>Example:</strong> ₹65,000 interest, general category, PAN linked. TDS is{' '}
              <strong>₹6,500</strong> and you receive <strong>₹58,500</strong>.
            </div>
            <p>
              The same rules apply whether you use the TDS on FD interest calculator SBI or the TDS on FD interest
              calculator HDFC version. The bank does not change the rule. Only the interest rate on your FD changes
              the interest figure. Enter your own rate, and the tool does the rest.
            </p>
          </section>

          {/* Senior Citizens */}
          <section id="fd-tds-seniors" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              TDS on FD Interest for Senior Citizens
            </h3>
            <p>
              Senior citizens get a higher limit of <strong>₹1,00,000</strong>. Many seniors also hold large FDs that
              pay interest above that, so check each bank. Under the old regime, seniors can also claim a deduction of
              up to ₹50,000 on deposit interest under Section 80TTB of the earlier law. Please confirm how it is
              numbered in the 2025 Act.
            </p>
          </section>

          {/* Individuals, Women, Companies */}
          <section id="fd-tds-categories" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              TDS on FD Interest for Individuals, Women and Companies
            </h3>
            <p>
              <strong>Individuals:</strong> the limits above apply. <strong>Women:</strong> there is no separate
              limit. A woman below 60 follows the general limit, and one aged 60 or more follows the senior limit.
            </p>
            <p>
              <strong>Companies:</strong> a company that earns FD interest is also subject to TDS above the bank&apos;s
              limit, but it cannot submit Form 15G or Form 121 as an individual does. The tax on its income is at
              corporate rates, so the TDS is just a credit. If a company itself accepts public deposits, a lower
              threshold applies to the interest it pays. Other payers, such as companies, have a limit of{' '}
              <strong>₹10,000</strong>.
            </p>
          </section>

          {/* Post Office FD */}
          <section id="post-office-fd" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              TDS on FD Interest in Post Office: Rules, Rates and Maximum Limit
            </h3>
            <p>
              Post office FDs are officially called <strong>Time Deposits (TD)</strong>. The post office TDS rules are
              the same as for banks. For an ordinary depositor, TDS applies only when interest crosses{' '}
              <strong>₹50,000</strong> in a year, and <strong>₹1,00,000</strong> for a senior citizen. The post
              office deducts 10% with PAN and 20% without.
            </p>
            <p className="font-semibold text-slate-900">
              Post Office FD interest rate (October to December 2026):
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200 max-w-md">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-900">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Tenure</th>
                    <th className="px-4 py-3 font-semibold text-right">Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  <tr>
                    <td className="px-4 py-2.5">1 year</td>
                    <td className="px-4 py-2.5 text-right font-semibold">6.9%</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5">2 years</td>
                    <td className="px-4 py-2.5 text-right font-semibold">7.0%</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5">3 years</td>
                    <td className="px-4 py-2.5 text-right font-semibold">7.1%</td>
                  </tr>
                  <tr className="bg-violet-50/30">
                    <td className="px-4 py-2.5">5 years</td>
                    <td className="px-4 py-2.5 text-right font-semibold text-violet-800">7.5%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The minimum deposit is ₹1,000 and there is no maximum limit. So the Post Office FD maximum limit is
              effectively nil, though deposits carry sovereign backing rather than bank deposit insurance. Interest is
              compounded quarterly. The government reviews rates every quarter, and the January to March 2027 rates are
              due at the end of December 2026, so check the official{' '}
              <a
                href="https://www.indiapost.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className={linkCls}
              >
                India Post portal
              </a>{' '}
              before you invest.
            </p>
            <p>
              For senior citizens, the post office TD offers the same rates as everyone else, but the higher TDS limit
              of ₹1,00,000 applies. Use the FD interest calculator above to estimate your annual interest and TDS. Some
              older pages show a ₹40,000 limit or a &ldquo;2021&rdquo; rule, so ignore them.
            </p>
          </section>

          {/* Form 121 */}
          <section id="avoid-tds-form-121" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              How to Avoid TDS on FD Interest (Form 121)
            </h3>
            <p>
              If your total income is below the taxable limit, you can ask the bank not to deduct TDS.{' '}
              <strong>Form 121</strong> replaces Forms 15G and 15H from tax year 2026-27. Submit it before the interest
              is credited, ideally in April, and renew it every year. It must be given to every bank or post office
              separately.
            </p>
            <p>
              HDFC Bank, for example, lists a Form 121 submission service on its website, and SBI has an online option
              in net banking and YONO. Menu names differ, so check yours. Read our{' '}
              <a
                href="/form-15g-pf-withdrawal"
                onClick={(e) => nav(e, '/form-15g-pf-withdrawal')}
                className={linkCls}
              >
                Form 121 guide
              </a>{' '}
              for the filling steps.
            </p>
          </section>

          {/* Refund */}
          <section id="fd-tds-refund" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">Can TDS on FD Be Refunded?</h3>
            <p>Yes. TDS is only an advance tax. You can claim a refund through your income tax return. Steps:</p>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>
                Check the interest and TDS in Form 26AS and AIS on the{' '}
                <a
                  href="https://www.incometax.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkCls}
                >
                  Income Tax e-Filing portal
                </a>
                .
              </li>
              <li>File your ITR and show the full FD interest.</li>
              <li>The excess TDS comes back as a refund to your bank account after processing.</li>
            </ol>
            <p>
              Even if your income is below the taxable limit, you still need to file a return to claim the refund. Next
              year, give Form 121 to stop the deduction.
            </p>
          </section>

          {/* Common Searches Summary */}
          <section id="fd-common-searches" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              One Paragraph for Common Searches
            </h3>
            <p>
              If you were searching for how much TDS on 20 lakh FD, TDS on FD interest for senior citizens, TDS on FD
              interest in post office for senior, or the TDS on FD interest limit, the answer is the same: the limit is
              ₹50,000 or ₹1,00,000 per bank or post office, the rate is 10% (20% without PAN), and the refund route is
              your ITR. Looking for a TDS calculator for salary? Salary TDS falls under Section 392 (earlier 192).
              There is no separate &ldquo;192B&rdquo;. Try our{' '}
              <a
                href="/tds-calculator"
                onClick={(e) => nav(e, '/tds-calculator', 'tds', 'salary')}
                className={linkCls}
              >
                TDS calculator for monthly salary
              </a>{' '}
              to see your payslip TDS for FY 2026-27.
            </p>
          </section>

          {/* Late TDS */}
          <section id="fd-late-tds" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              What If TDS Is Deducted Late? (TDS Interest)
            </h3>
            <p>
              This matters mostly to employers and payers. As per the earlier rules, a deductor pays about{' '}
              <strong>1% a month</strong> for late deduction and <strong>1.5% a month</strong> for late deposit. Please
              confirm the current rates under the 2025 Act before relying on them.
            </p>
          </section>

          {/* Mistakes */}
          <section id="fd-mistakes" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">Common Mistakes to Avoid</h3>
            <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 sm:p-5">
              <ul className="space-y-2 text-sm sm:text-[15px] text-amber-950">
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <span>Assuming each FD has its own limit</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <span>Forgetting RD interest when adding up</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <span>Giving the old Form 15G after April 2026</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <span>Skipping PAN linking</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <span>Not reporting the interest in your ITR</span>
                </li>
              </ul>
            </div>
          </section>

          {/* FAQs */}
          <section id="fd-faqs" className="scroll-mt-24 space-y-3">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-violet-700 shrink-0" />
              <h3 className="font-display text-xl font-bold text-slate-900">FAQs</h3>
            </div>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {FD_TDS_FAQS.map((item, idx) => {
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
          <section id="fd-final-word" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">Final Word</h3>
            <p>
              Add up your yearly FD interest, compare it to your limit, and decide before April whether Form 121
              applies. Use the calculator above, keep your PAN linked, and match your interest with Form 26AS before
              filing. For complex cases, such as a company or large senior citizen deposits, take advice from a CA.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href="/tds-calculator"
                onClick={(e) => nav(e, '/tds-calculator', 'tds', 'salary')}
                className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 text-xs sm:text-sm font-medium hover:bg-violet-100 transition-colors"
              >
                Salary TDS Calculator
              </a>
              <a
                href="/form-15g-pf-withdrawal"
                onClick={(e) => nav(e, '/form-15g-pf-withdrawal')}
                className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 text-xs sm:text-sm font-medium hover:bg-violet-100 transition-colors"
              >
                Form 121 Guide
              </a>
              <a
                href="/epf-interest-calculator"
                onClick={(e) => nav(e, '/epf-interest-calculator', 'epf')}
                className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 text-xs sm:text-sm font-medium hover:bg-violet-100 transition-colors"
              >
                EPF Interest Calculator
              </a>
              <a
                href="/hra-exemption-calculator"
                onClick={(e) => nav(e, '/hra-exemption-calculator', 'hra')}
                className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 text-xs sm:text-sm font-medium hover:bg-violet-100 transition-colors"
              >
                HRA Exemption Calculator
              </a>
            </div>
          </section>

          {/* Disclaimer */}
          <footer className="pt-4 border-t border-slate-200 flex gap-2.5 text-xs sm:text-sm text-slate-600">
            <ShieldCheck className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
            <p>
              <strong>Disclaimer:</strong> This is general information, not tax advice. Rules and rates can change,
              including in the Union Budget on 1 February 2027. Last updated: 23 December 2026.
            </p>
          </footer>
        </div>
      </div>
    </article>
  );
};
