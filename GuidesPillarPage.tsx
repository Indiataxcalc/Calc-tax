import React from 'react';
import { ArrowRight, BookOpen, Calculator, FileText, ShieldCheck } from 'lucide-react';
import { CalculatorTab, TdsSubTab } from './Header';

interface GuidesPillarPageProps {
  onNavigate: (path: string, tool?: CalculatorTab, tdsSubTab?: TdsSubTab) => void;
}

export interface PillarPostItem {
  slug: string;
  title: string;
  badge: string;
  readTime: string;
  summary: string;
  image?: string;
}

export const PF_TAX_PILLAR_POSTS: PillarPostItem[] = [
  {
    slug: '/pf-withdrawal-guide',
    title: 'EPF Withdrawal Online',
    badge: 'PF Withdrawal',
    readTime: '8 min read · Updated 2026',
    summary:
      'Complete step-by-step EPF withdrawal procedure online via UAN & UMANG. Covers Form 19, Form 31, auto-settlement limits, claim status tracking, and 5-year taxability & Section 192A TDS rules.',
    image: '/assets/epf-withdrawal-feature.webp',
  },
  {
    slug: '/form-15g-pf-withdrawal',
    title: 'How to Fill Form 15G for PF Withdrawal (Now Form 121)',
    badge: 'Form 121 · TDS Exemption',
    readTime: '7 min read · Updated Dec 2026',
    summary:
      'Complete guide to Form 15G for PF withdrawal (now merged into Form 121 under Section 393(6)) and FD interest in SBI, YONO & other banks to avoid 10% TDS.',
    image: '/assets/form-15g-pf-withdrawal-feature.webp',
  },
  {
    slug: '/tds-rates-2026-27',
    title: 'TDS Rates Chart FY 2026-27',
    badge: 'Reference Table',
    readTime: '4 min read · AY 2027-28',
    summary:
      'Complete FY 2026-27 Indian TDS rates chart covering Salary, FD Interest, Rent, Contractor, and Professional fees with PAN and non-PAN deduction rates.',
  },
  {
    slug: '/tds-vs-tcs',
    title: 'TDS vs TCS Difference Explained',
    badge: 'Tax Basics',
    readTime: '4 min read · FY 2026-27',
    summary:
      'Understand the key differences between Tax Deducted at Source (TDS) and Tax Collected at Source (TCS) in India with Form 26AS and AIS credit examples.',
  },
];

export const GuidesPillarPage: React.FC<GuidesPillarPageProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent, path: string, tool?: CalculatorTab, sub?: TdsSubTab) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path, tool, sub);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Pillar Header */}
      <header className="bg-white border border-violet-200/80 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-semibold mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Knowledge Pillar · FY 2026-27</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          PF &amp; Tax Guides
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          All step-by-step guides on EPF withdrawal, Form 15G/15H, TDS thresholds, and Indian income tax rules in one
          place. Select any guide below to read the full article.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="/epf-interest-calculator"
            onClick={(e) => go(e, '/epf-interest-calculator', 'epf')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-violet-50 text-violet-800 text-xs font-semibold border border-violet-200 hover:bg-violet-100 transition-colors"
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Open EPF Interest Calculator</span>
          </a>
          <a
            href="/tds-calculator"
            onClick={(e) => go(e, '/tds-calculator', 'tds', 'salary')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-50 text-slate-700 text-xs font-semibold border border-slate-200 hover:bg-slate-100 transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>TDS Calculator FY 2026-27</span>
          </a>
        </div>
      </header>

      {/* Posts Grid under PF & Tax Guides Pillar */}
      <section aria-labelledby="pillar-posts-heading" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 id="pillar-posts-heading" className="font-display text-lg sm:text-xl font-bold text-slate-900">
            All Guides Under PF &amp; Tax Guides
          </h2>
          <span className="text-xs font-medium text-slate-500">{PF_TAX_PILLAR_POSTS.length} Guides</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PF_TAX_PILLAR_POSTS.map((post) => (
            <a
              key={post.slug}
              href={post.slug}
              onClick={(e) => go(e, post.slug)}
              className="group bg-white border border-violet-200/80 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-violet-400 transition-all flex flex-col justify-between"
            >
              <div>
                {post.image && (
                  <div className="aspect-[16/9] w-full overflow-hidden bg-violet-50 border-b border-violet-100">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                    />
                  </div>
                )}
                <div className="p-5 sm:p-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800 font-semibold">
                      <FileText className="w-3 h-3" />
                      {post.badge}
                    </span>
                    <span className="text-slate-500">{post.readTime}</span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{post.summary}</p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 pt-2 flex items-center text-sm font-semibold text-violet-700 group-hover:text-violet-900">
                <span>Read {post.title}</span>
                <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
