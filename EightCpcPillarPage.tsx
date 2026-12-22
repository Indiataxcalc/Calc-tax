import React from 'react';
import { ArrowRight, Calculator, Newspaper } from 'lucide-react';
import { CalculatorTab, TdsSubTab } from './Header';

interface EightCpcPillarPageProps {
  onNavigate: (path: string, tool?: CalculatorTab, tdsSubTab?: TdsSubTab) => void;
}

export interface EightCpcNewsItem {
  slug: string;
  title: string;
  date: string;
  summary: string;
}

// Keep empty until news posts are published — items render one by one automatically when added.
export const EIGHT_CPC_NEWS: EightCpcNewsItem[] = [];

export const EightCpcPillarPage: React.FC<EightCpcPillarPageProps> = ({ onNavigate }) => {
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
          <Newspaper className="w-3.5 h-3.5" />
          <span>8th Pay Commission Hub</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          8 CPC Latest News
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Official updates, salary tools, and articles for the 8th Central Pay Commission.
        </p>
      </header>

      {/* Available 8CPC Tool */}
      <section aria-labelledby="eight-cpc-tools-heading" className="space-y-4">
        <h2 id="eight-cpc-tools-heading" className="font-display text-lg sm:text-xl font-bold text-slate-900">
          Available 8CPC Tool
        </h2>

        <a
          href="/8cpc-calculator"
          onClick={(e) => go(e, '/8cpc-calculator')}
          className="group block bg-white border-2 border-violet-200 hover:border-violet-500 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-violet-700 text-white text-[11px] font-semibold">
                <Calculator className="w-3 h-3" />
                <span>8CPC Calculator</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
                8th Pay Commission Salary Calculator 2027
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Select your 7th CPC Pay Level (1–18), filtered Basic Pay, Defence MSP, HRA city (X/Y/Z/0%), auto-filled
                Transport Allowance, pension scheme (OPS/NPS/UPS/Nil), and expected fitment factor with editable HRA %
                in the result table.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-700 group-hover:bg-violet-800 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors">
              <span>Open 8CPC Calculator</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </a>
      </section>

      {/* News List — renders one by one ONLY when posts are added (no empty placeholder block) */}
      {EIGHT_CPC_NEWS.length > 0 && (
        <section aria-labelledby="eight-cpc-news-heading" className="space-y-4">
          <h2 id="eight-cpc-news-heading" className="font-display text-lg sm:text-xl font-bold text-slate-900">
            Latest Updates
          </h2>
          <div className="space-y-4">
            {EIGHT_CPC_NEWS.map((item) => (
              <a
                key={item.slug}
                href={item.slug}
                onClick={(e) => go(e, item.slug)}
                className="group block bg-white border border-violet-200/80 hover:border-violet-400 rounded-xl p-5 shadow-sm hover:shadow-md transition-all"
              >
                <div className="text-xs font-medium text-violet-700 mb-1">{item.date}</div>
                <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.summary}</p>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
