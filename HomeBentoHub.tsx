import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Calculator,
  CreditCard,
  Home,
  IndianRupee,
  Newspaper,
  Percent,
  PiggyBank,
} from 'lucide-react';
import { CalculatorTab, TdsSubTab } from './Header';

interface HomeBentoHubProps {
  onNavigate: (path: string, tool?: CalculatorTab, tdsSubTab?: TdsSubTab) => void;
}

type ToolFilter = 'all' | 'salary' | 'tds-rent' | 'epf' | '8cpc' | 'charts';

interface BentoToolCard {
  id: string;
  title: string;
  badge: string;
  description: string;
  path: string;
  tool?: CalculatorTab;
  sub?: TdsSubTab;
  featured?: boolean;
  categories: ToolFilter[];
  icon: React.FC<{ className?: string }>;
  cta?: string;
}

const FILTER_TABS: Array<{ id: ToolFilter; label: string }> = [
  { id: 'all', label: 'All Tools' },
  { id: 'salary', label: 'Salary & Income' },
  { id: 'tds-rent', label: 'TDS & Rent' },
  { id: 'epf', label: 'EPF & Savings' },
  { id: '8cpc', label: '8CPC' },
  { id: 'charts', label: 'Tax Charts' },
];

const BENTO_TOOLS: BentoToolCard[] = [
  {
    id: 'salary-tds',
    title: 'Salary TDS Calculator',
    badge: 'FY 2026-27 · Section 392',
    description:
      'Calculate take-home pay, tax liability & monthly TDS under the New Tax Regime.',
    path: '/tds-calculator',
    tool: 'tds',
    sub: 'salary',
    featured: true,
    categories: ['all', 'salary'],
    icon: CreditCard,
    cta: 'Calculate Now',
  },
  {
    id: 'fd-tds',
    title: 'FD Interest TDS',
    badge: 'Section 194A',
    description:
      'Check TDS deductions on fixed deposit interest & Form 121 (15G/15H) exemptions.',
    path: '/tds-on-fd-calculator',
    tool: 'tds',
    sub: 'fd',
    categories: ['all', 'tds-rent', 'epf'],
    icon: IndianRupee,
  },
  {
    id: 'rent-tax',
    title: 'Rent Tax 194IB/194I',
    badge: 'FY 2026-27',
    description:
      'Compute TDS on monthly rent over ₹50,000 for individuals, landlords & co-tenants.',
    path: '/tds-on-rent-calculator',
    tool: 'tds',
    sub: 'rent',
    categories: ['all', 'tds-rent'],
    icon: Home,
  },
  {
    id: 'hra-exemption',
    title: 'HRA Exemption',
    badge: 'Section 10(13A)',
    description:
      'Optimize rent tax relief. Compare actual rent paid vs basic salary allowance.',
    path: '/hra-exemption-calculator',
    tool: 'hra',
    categories: ['all', 'salary', 'tds-rent'],
    icon: Building2,
  },
  {
    id: 'epf-interest',
    title: 'EPF Interest 8.25%',
    badge: 'FY 2025-26 / 2026-27',
    description:
      'Calculate employer & employee EPF growth, compounding & retirement corpus.',
    path: '/epf-interest-calculator',
    tool: 'epf',
    categories: ['all', 'epf'],
    icon: PiggyBank,
  },
  {
    id: '8cpc-calculator',
    title: '8CPC Calculator',
    badge: 'NEW · 2027',
    description:
      '8th Pay Commission Salary Calculator 2027 with Pay Level, MSP, HRA, TA & fitment factor.',
    path: '/8cpc-calculator',
    categories: ['all', 'salary', '8cpc'],
    icon: Calculator,
  },
  {
    id: '8cpc-news',
    title: '8 CPC Latest News',
    badge: '8CPC Hub',
    description:
      '8th Pay Commission tools, updates & official announcements in one place.',
    path: '/8cpc',
    categories: ['all', '8cpc'],
    icon: Newspaper,
  },
  {
    id: 'tds-rates',
    title: 'TDS Rates Chart',
    badge: 'Updated for 2026',
    description:
      'Quick reference lookup for FY 2026-27 TDS sections, threshold limits & rates.',
    path: '/tds-rates-2026-27',
    categories: ['all', 'charts'],
    icon: Percent,
  },
];

const FEATURED_GUIDES = [
  {
    slug: '/pf-withdrawal-guide',
    title: 'EPF Withdrawal Online',
    summary:
      'Step-by-step guide to claim PF advance, Form 31, and full withdrawal rules.',
    meta: 'EPF Guide · 8 min read',
    image: '/assets/epf-withdrawal-feature.webp',
    alt: 'EPF Withdrawal Online procedure guide thumbnail',
  },
  {
    slug: '/form-15g-pf-withdrawal',
    title: 'Form 15G (Now Form 121) Guide',
    summary:
      'How to submit the new Form 121 for zero TDS on PF withdrawal & FD interest.',
    meta: 'TDS Exemption · 7 min read',
    image: '/assets/form-15g-pf-withdrawal-feature.webp',
    alt: 'Form 15G for PF withdrawal (now Form 121) AI-generated guide thumbnail',
  },
];

export const HomeBentoHub: React.FC<HomeBentoHubProps> = ({ onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState<ToolFilter>('all');

  const visibleTools =
    activeFilter === 'all'
      ? BENTO_TOOLS
      : BENTO_TOOLS.filter((tool) => tool.categories.includes(activeFilter));

  const go = (e: React.MouseEvent, path: string, tool?: CalculatorTab, sub?: TdsSubTab) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path, tool, sub);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-6 space-y-8 sm:space-y-10">
      {/* Compact Centered Hero */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-900 leading-[1.15]">
          Smart Indian <span className="text-violet-700">Tax &amp; PF</span> Tools
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Free FY 2026-27 calculators updated for the Income-tax Act, 2025
        </p>

        {/* Segmented Filter Pill Tabs */}
        <div
          className="inline-flex flex-wrap justify-center gap-1 p-1.5 mt-2 rounded-2xl sm:rounded-full bg-white/90 border border-violet-200/80 shadow-sm"
          role="tablist"
          aria-label="Filter tax calculators"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-violet-700 text-white shadow-sm'
                    : 'text-slate-600 hover:text-violet-700 hover:bg-violet-50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {visibleTools.map((card) => {
          const Icon = card.icon;
          if (card.featured && activeFilter === 'all') {
            return (
              <a
                key={card.id}
                href={card.path}
                onClick={(e) => go(e, card.path, card.tool, card.sub)}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-700 via-violet-600 to-indigo-700 text-white p-6 shadow-md shadow-violet-900/15 hover:shadow-lg hover:shadow-violet-900/20 hover:-translate-y-0.5 transition-all flex flex-col justify-between min-h-[196px]"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 shrink-0">
                        <Icon className="w-5 h-5 text-white" />
                      </span>
                      <div>
                        <h2 className="font-display text-lg font-bold leading-snug">
                          {card.title}
                        </h2>
                        <span className="text-[11px] font-medium text-violet-100">
                          {card.badge}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-violet-50/95 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="pt-4 flex items-center text-sm font-semibold text-white">
                  <span>{card.cta || 'Open Tool'}</span>
                  <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            );
          }

          return (
            <a
              key={card.id}
              href={card.path}
              onClick={(e) => go(e, card.path, card.tool, card.sub)}
              className="group rounded-2xl bg-white/95 border border-violet-200/80 hover:border-violet-400 p-6 shadow-[0_2px_10px_rgba(109,40,217,0.04)] hover:shadow-md hover:shadow-violet-900/8 hover:-translate-y-0.5 transition-all flex flex-col justify-between min-h-[196px]"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-violet-100 text-violet-700 shrink-0 group-hover:bg-violet-700 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h2 className="font-display text-base sm:text-[17px] font-bold text-slate-900 group-hover:text-violet-700 transition-colors leading-snug">
                      {card.title}
                    </h2>
                  </div>
                  <span className="shrink-0 px-2 py-0.5 rounded-full bg-violet-50 border border-violet-200/80 text-[10px] font-semibold text-violet-800 whitespace-nowrap">
                    {card.badge}
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{card.description}</p>
              </div>

              <div className="pt-4 flex items-center justify-between text-xs font-semibold text-violet-700">
                <span>Open Calculator</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          );
        })}
      </div>

      {/* PF & Tax Guides Horizontal Strip */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            PF &amp; Tax Guides
          </h2>
          <a
            href="/guides"
            onClick={(e) => go(e, '/guides')}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-violet-700 hover:text-violet-900 transition-colors whitespace-nowrap"
          >
            <span>Read Latest Articles</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {FEATURED_GUIDES.map((guide) => (
            <a
              key={guide.slug}
              href={guide.slug}
              onClick={(e) => go(e, guide.slug)}
              className="group bg-white/95 border border-violet-200/80 hover:border-violet-400 rounded-2xl p-3.5 sm:p-4 shadow-[0_2px_10px_rgba(109,40,217,0.04)] hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center gap-4"
            >
              <div className="w-28 sm:w-36 aspect-[16/10] shrink-0 overflow-hidden rounded-xl bg-violet-50 border border-violet-100">
                <img
                  src={guide.image}
                  alt={guide.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                />
              </div>
              <div className="min-w-0 space-y-1">
                <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 group-hover:text-violet-700 transition-colors line-clamp-2">
                  {guide.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed line-clamp-2">
                  {guide.summary}
                </p>
                <p className="text-[11px] font-medium text-violet-700 pt-0.5">{guide.meta}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
