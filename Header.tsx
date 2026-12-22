import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogoMark } from './logos';

export type CalculatorTab = 'tds' | 'hra' | 'epf';
export type TdsSubTab = 'salary' | 'fd' | 'rent';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string, tool?: CalculatorTab, tdsSubTab?: TdsSubTab) => void;
}

const CALCULATOR_MENU_LINKS: Array<{
  path: string;
  label: string;
  sublabel: string;
  tool?: CalculatorTab;
  sub?: TdsSubTab;
}> = [
  {
    path: '/tds-calculator',
    label: 'TDS Calculator New Tax Regime India 2027',
    sublabel: 'Salary (192), FD (194A) & Rent (194I/194IB)',
    tool: 'tds',
    sub: 'salary',
  },
  {
    path: '/tds-on-salary-calculator',
    label: 'TDS on Salary Calculator',
    sublabel: 'Section 192 — New vs Old Tax Regime',
    tool: 'tds',
    sub: 'salary',
  },
  {
    path: '/tds-on-fd-calculator',
    label: 'TDS on FD Calculator',
    sublabel: 'Section 194A — Bank & Post Office FD',
    tool: 'tds',
    sub: 'fd',
  },
  {
    path: '/tds-on-rent-calculator',
    label: 'Rent Tax Calculator India 2027',
    sublabel: 'Section 194IB (2%) & 194I (10%)',
    tool: 'tds',
    sub: 'rent',
  },
  {
    path: '/hra-exemption-calculator',
    label: 'HRA Exemption Calculator',
    sublabel: 'Section 10(13A) Metro & Non-Metro',
    tool: 'hra',
  },
  {
    path: '/epf-interest-calculator',
    label: 'EPF Interest Calculator',
    sublabel: '8.25% monthly running balance & corpus',
    tool: 'epf',
  },
];

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const [toolsOpen, setToolsOpen] = useState(false);
  const [cpcOpen, setCpcOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const cpcDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setToolsOpen(false);
      }
      if (cpcDropdownRef.current && !cpcDropdownRef.current.contains(e.target as Node)) {
        setCpcOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent,
    path: string,
    tool?: CalculatorTab,
    tdsSubTab?: TdsSubTab
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setToolsOpen(false);
    setCpcOpen(false);
    setMobileMenuOpen(false);
    onNavigate(path, tool, tdsSubTab);
  };

  const isCalculatorRoute = CALCULATOR_MENU_LINKS.some((item) => item.path === currentPath);
  const is8CpcRoute = currentPath === '/8cpc' || currentPath === '/8cpc-calculator';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-violet-200/80 shadow-[0_1px_2px_rgba(109,40,217,0.04)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Modern CalcTax Brand Logo & Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-md"
          aria-label="calctax.in – Tax Calculator Home"
        >
          <BrandLogoMark id={3} size={30} />
          <span className="font-display text-xl font-bold tracking-tight text-slate-900">
            Calc<span className="text-violet-700">Tax</span>
            <span className="text-xs font-semibold text-violet-500 ml-0.5">.in</span>
          </span>
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          className="hidden md:flex items-center md:gap-5 lg:gap-8 text-sm font-medium text-slate-700"
          aria-label="Main navigation"
        >
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-violet-700 ${
              currentPath === '/' ? 'text-violet-700 font-semibold' : ''
            }`}
          >
            Home
          </a>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setToolsOpen((prev) => !prev)}
              aria-expanded={toolsOpen}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded ${
                isCalculatorRoute ? 'text-violet-700 font-semibold' : ''
              }`}
            >
              <span>Calculators</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${toolsOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {toolsOpen && (
              <div
                className="absolute left-0 mt-2 w-72 bg-white border border-violet-200 rounded-xl shadow-lg shadow-violet-900/10 py-1.5 z-50"
                role="menu"
              >
                {CALCULATOR_MENU_LINKS.map((item, idx) => (
                  <a
                    key={item.path}
                    href={item.path}
                    role="menuitem"
                    onClick={(e) => handleLinkClick(e, item.path, item.tool, item.sub)}
                    className={`block w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-violet-50 hover:text-violet-700 ${
                      idx > 0 ? 'border-t border-violet-100/80' : ''
                    } ${
                      currentPath === item.path
                        ? 'bg-violet-50/90 text-violet-800'
                        : 'text-slate-800'
                    }`}
                  >
                    <div className="font-semibold">{item.label}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{item.sublabel}</div>
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="relative" ref={cpcDropdownRef}>
            <button
              type="button"
              onClick={() => setCpcOpen((prev) => !prev)}
              aria-expanded={cpcOpen}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded ${
                is8CpcRoute ? 'text-violet-700 font-semibold' : ''
              }`}
            >
              <span>8cpc</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${cpcOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {cpcOpen && (
              <div
                className="absolute left-0 mt-2 w-64 bg-white border border-violet-200 rounded-xl shadow-lg shadow-violet-900/10 py-1.5 z-50"
                role="menu"
              >
                <a
                  href="/8cpc"
                  role="menuitem"
                  onClick={(e) => handleLinkClick(e, '/8cpc')}
                  className={`block w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-violet-50 hover:text-violet-700 ${
                    currentPath === '/8cpc' ? 'bg-violet-50/90 text-violet-800' : 'text-slate-800'
                  }`}
                >
                  <div className="font-semibold">8 CPC Latest News</div>
                  <div className="text-xs text-slate-500 mt-0.5">8th Pay Commission Hub &amp; updates</div>
                </a>
                <a
                  href="/8cpc-calculator"
                  role="menuitem"
                  onClick={(e) => handleLinkClick(e, '/8cpc-calculator')}
                  className={`block w-full text-left px-4 py-2.5 text-sm border-t border-violet-100/80 transition-colors hover:bg-violet-50 hover:text-violet-700 ${
                    currentPath === '/8cpc-calculator' ? 'bg-violet-50/90 text-violet-800' : 'text-slate-800'
                  }`}
                >
                  <div className="font-semibold">8CPC Calculator</div>
                  <div className="text-xs text-slate-500 mt-0.5">8th Pay Commission Salary Calculator 2027</div>
                </a>
              </div>
            )}
          </div>

          <a
            href="/tds-rates-2026-27"
            onClick={(e) => handleLinkClick(e, '/tds-rates-2026-27')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-violet-700 ${
              currentPath === '/tds-rates-2026-27' ? 'text-violet-700 font-semibold' : ''
            }`}
          >
            TDS Rates
          </a>

          <a
            href="/guides"
            onClick={(e) => handleLinkClick(e, '/guides')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-violet-700 ${
              ['/guides', '/pf-withdrawal-guide', '/form-15g-pf-withdrawal', '/tds-rates-2026-27', '/tds-vs-tcs'].includes(currentPath)
                ? 'text-violet-700 font-semibold'
                : ''
            }`}
          >
            PF &amp; Tax Guides
          </a>
          <a
            href="/contact-us"
            onClick={(e) => handleLinkClick(e, '/contact-us')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-violet-700 ${
              currentPath === '/contact-us' ? 'text-violet-700 font-semibold' : ''
            }`}
          >
            Contact
          </a>
        </nav>

        {/* Mobile Drawer Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 text-slate-700 hover:bg-violet-50 hover:text-violet-700 rounded-lg transition-colors shrink-0"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer (All real <a> links for separate page URLs) */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-violet-200 bg-white px-4 py-3 space-y-1">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className={`block w-full text-left px-3 py-2.5 text-sm font-medium rounded-md ${
              currentPath === '/'
                ? 'bg-violet-50 text-violet-800 font-semibold'
                : 'text-slate-800 hover:bg-violet-50'
            }`}
          >
            Home
          </a>
          {CALCULATOR_MENU_LINKS.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => handleLinkClick(e, item.path, item.tool, item.sub)}
              className={`block w-full text-left px-3 py-2.5 text-sm font-medium rounded-md ${
                currentPath === item.path
                  ? 'bg-violet-50 text-violet-800 font-semibold'
                  : 'text-slate-800 hover:bg-violet-50'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="/8cpc"
            onClick={(e) => handleLinkClick(e, '/8cpc')}
            className={`block w-full text-left px-3 py-2.5 text-sm font-medium rounded-md ${
              currentPath === '/8cpc' ? 'bg-violet-50 text-violet-800 font-semibold' : 'text-slate-800 hover:bg-violet-50'
            }`}
          >
            8 CPC Latest News
          </a>
          <a
            href="/8cpc-calculator"
            onClick={(e) => handleLinkClick(e, '/8cpc-calculator')}
            className={`block w-full text-left px-3 py-2.5 text-sm font-medium rounded-md ${
              currentPath === '/8cpc-calculator' ? 'bg-violet-50 text-violet-800 font-semibold' : 'text-slate-800 hover:bg-violet-50'
            }`}
          >
            8CPC Calculator (2027)
          </a>
          <a
            href="/tds-rates-2026-27"
            onClick={(e) => handleLinkClick(e, '/tds-rates-2026-27')}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-violet-50 rounded-md"
          >
            TDS Rates Chart (FY 2026-27)
          </a>
          <a
            href="/guides"
            onClick={(e) => handleLinkClick(e, '/guides')}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-violet-50 rounded-md"
          >
            PF Withdrawal &amp; Tax Guide
          </a>
          <a
            href="/contact-us"
            onClick={(e) => handleLinkClick(e, '/contact-us')}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-violet-50 rounded-md"
          >
            Contact
          </a>
        </div>
      )}
    </header>
  );
};
