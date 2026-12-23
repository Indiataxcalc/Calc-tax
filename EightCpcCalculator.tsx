import React, { useMemo, useState } from 'react';
import { AlertTriangle, ArrowLeft, BookOpen, Calculator, ChevronDown, Info, List, ShieldCheck } from 'lucide-react';
import { CalculatorTab, TdsSubTab } from './Header';

interface EightCpcCalculatorProps {
  onNavigate: (path: string, tool?: CalculatorTab, tdsSubTab?: TdsSubTab) => void;
}

function buildCells(start: number, count: number): number[] {
  const cells = [start];
  let current = start;
  for (let i = 1; i < count; i++) {
    current = Math.round((current * 1.03) / 100) * 100;
    cells.push(current);
  }
  return cells;
}

const PAY_MATRIX: Record<string, { label: string; cells: number[] }> = {
  '1': { label: 'Level 1 (GP 1800)', cells: buildCells(18000, 40) },
  '2': { label: 'Level 2 (GP 1900)', cells: buildCells(19900, 40) },
  '3': { label: 'Level 3 (GP 2000)', cells: buildCells(21700, 40) },
  '4': { label: 'Level 4 (GP 2400)', cells: buildCells(25500, 40) },
  '5': { label: 'Level 5 (GP 2800)', cells: buildCells(29200, 40) },
  '6': { label: 'Level 6 (GP 4200)', cells: buildCells(35400, 40) },
  '7': { label: 'Level 7 (GP 4600)', cells: buildCells(44900, 40) },
  '8': { label: 'Level 8 (GP 4800)', cells: buildCells(47600, 40) },
  '9': { label: 'Level 9 (GP 5400 PB-2)', cells: buildCells(53100, 40) },
  '10': { label: 'Level 10 (GP 5400 PB-3)', cells: buildCells(56100, 40) },
  '11': { label: 'Level 11 (GP 6600)', cells: buildCells(67700, 39) },
  '12': { label: 'Level 12 (GP 7600)', cells: buildCells(78800, 34) },
  '13': { label: 'Level 13 (GP 8700)', cells: buildCells(123100, 20) },
  '13A': { label: 'Level 13A (GP 8900)', cells: buildCells(131100, 18) },
  '14': { label: 'Level 14 (GP 10000)', cells: buildCells(144200, 15) },
  '15': { label: 'Level 15 (HAG)', cells: buildCells(182200, 8) },
  '16': { label: 'Level 16 (HAG+)', cells: buildCells(205400, 4) },
  '17': { label: 'Level 17 (Apex)', cells: [225000] },
  '18': { label: 'Level 18 (Cabinet Sec.)', cells: [250000] },
};

const PAY_LEVEL_KEYS = Object.keys(PAY_MATRIX);
const CURRENT_DA_RATE = 0.63; // 63% DA w.e.f. 1 July 2026
const FITMENT_PRESETS = [1.92, 2.28, 2.57, 2.86, 3.0];

type TaCityType = 'tpta' | 'other' | 'none';
type PensionScheme = 'ops' | 'nps' | 'ups' | 'nil';

function computeBaseTA(level: string, basic: number, cityType: TaCityType): number {
  if (cityType === 'none') return 0;
  if (level === '1' || level === '2') {
    if (basic >= 24200) return cityType === 'tpta' ? 3600 : 1800;
    return cityType === 'tpta' ? 1350 : 900;
  }
  if (['3', '4', '5', '6', '7', '8'].includes(level)) {
    return cityType === 'tpta' ? 3600 : 1800;
  }
  return cityType === 'tpta' ? 7200 : 3600;
}

const fmt = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;


const EIGHT_CPC_TOC = [
  { id: 'status-today', label: 'Where the 8th Pay Commission Stands Today' },
  { id: 'how-calculator-works', label: 'How Our 8th Pay Commission Salary Calculator Works' },
  { id: 'what-is-fitment-factor', label: 'What Is a Fitment Factor?' },
  { id: 'salary-list-level-wise', label: '8th Pay Commission Salary List (Illustrative, Level-wise)' },
  { id: 'level-3-example', label: '8th Pay Commission Salary Calculator Level 3: Worked Example' },
  { id: 'defence-army', label: '8th CPC Salary Calculator for Defence Personnel and Army' },
  { id: 'railway-employees', label: '8th CPC Salary Calculator for Railway Employees' },
  { id: 'arrears-calculator', label: '8th Pay Commission Arrears Calculator: How to Estimate' },
  { id: 'when-will-it-come', label: '8th Pay Commission Salary: When Will It Come?' },
  { id: 'different-results', label: 'Why Do Different Calculators Show Different Results?' },
  { id: 'eight-cpc-faqs', label: 'FAQs' },
  { id: 'final-word', label: 'Final Word' },
];

const ILLUSTRATIVE_LEVEL_TABLE = [
  { level: 'Level 1', entry: '₹18,000', f183: '₹32,940', f228: '₹41,040', f286: '₹51,480' },
  { level: 'Level 2', entry: '₹19,900', f183: '₹36,417', f228: '₹45,372', f286: '₹56,914' },
  { level: 'Level 3', entry: '₹21,700', f183: '₹39,711', f228: '₹49,476', f286: '₹62,062' },
  { level: 'Level 4', entry: '₹25,500', f183: '₹46,665', f228: '₹58,140', f286: '₹72,930' },
  { level: 'Level 5', entry: '₹29,200', f183: '₹53,436', f228: '₹66,576', f286: '₹83,512' },
  { level: 'Level 6', entry: '₹35,400', f183: '₹64,782', f228: '₹80,712', f286: '₹1,01,244' },
  { level: 'Level 10', entry: '₹56,100', f183: '₹1,02,663', f228: '₹1,27,908', f286: '₹1,60,446' },
];

const EIGHT_CPC_FAQS = [
  {
    q: '1. Has the fitment factor been announced? Which one should I use?',
    a: 'No. No fitment factor has been approved so far. Try a few values, such as 1.83, 2.28 and 2.57, and look at the range instead of a single figure.',
  },
  {
    q: '2. I get MSP. What do I enter in the calculator?',
    a: 'Enter your basic pay in the basic field and your MSP in the MSP field. The tool adds them, then applies the factor. Check the official treatment once it is declared.',
  },
  {
    q: '3. Why do my HRA and Transport Allowance stay the same in the result?',
    a: 'Because no new rates are notified. The tool leaves them unchanged. Real HRA may rise with basic pay, so your actual gross could be higher than the estimate shown.',
  },
  {
    q: '4. My result looks lower than a friend’s. Is something wrong?',
    a: 'Check three things: the fitment factor, whether MSP is included, and whether the other calculator adds DA or HRA. Different assumptions give different answers.',
  },
  {
    q: '5. Can I calculate arrears using this tool?',
    a: 'You can estimate it. Take the difference between expected new pay and what you received, then multiply by the months in the gap. Treat the figure as rough until the effective and payment dates are announced.',
  },
  {
    q: '6. Is this calculator official, and will my salary match it?',
    a: 'No. It is a planning tool made by calctax.in, not a government product. The final pay will depend on the Commission’s report and the government’s decision.',
  },
];

export const EightCpcCalculator: React.FC<EightCpcCalculatorProps> = ({ onNavigate }) => {
  const [payLevel, setPayLevel] = useState<string>('5');
  const [basicPay, setBasicPay] = useState<number>(PAY_MATRIX['5'].cells[0]);
  const [msp, setMsp] = useState<number>(0);
  const [hraPctInput, setHraPctInput] = useState<number>(20);
  const [taCityType, setTaCityType] = useState<TaCityType>('tpta');
  const [taAmount, setTaAmount] = useState<number>(
    Math.round(computeBaseTA('5', PAY_MATRIX['5'].cells[0], 'tpta') * (1 + CURRENT_DA_RATE))
  );
  const [pensionScheme, setPensionScheme] = useState<PensionScheme>('nps');
  const [fitmentFactor, setFitmentFactor] = useState<number>(2.57);

  // Calculated state
  const [hasCalculated, setHasCalculated] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [calc7Basic, setCalc7Basic] = useState<number>(PAY_MATRIX['5'].cells[0]);
  const [calcMsp, setCalcMsp] = useState<number>(0);
  const [calcFF, setCalcFF] = useState<number>(2.57);
  const [calc8Basic, setCalc8Basic] = useState<number>(0);
  const [resultHraPct, setResultHraPct] = useState<number>(20);
  const [resultTaAmount, setResultTaAmount] = useState<number>(0);
  const [resultScheme, setResultScheme] = useState<PensionScheme>('nps');

  const levelCells = useMemo(() => PAY_MATRIX[payLevel].cells, [payLevel]);
  const autoBaseTA = useMemo(
    () => computeBaseTA(payLevel, basicPay, taCityType),
    [payLevel, basicPay, taCityType]
  );

  const handleLevelChange = (nextLevel: string) => {
    const nextBasic = PAY_MATRIX[nextLevel].cells[0];
    setPayLevel(nextLevel);
    setBasicPay(nextBasic);
    const nextBaseTA = computeBaseTA(nextLevel, nextBasic, taCityType);
    setTaAmount(Math.round(nextBaseTA * (1 + CURRENT_DA_RATE)));
  };

  const handleBasicChange = (nextBasic: number) => {
    setBasicPay(nextBasic);
    const nextBaseTA = computeBaseTA(payLevel, nextBasic, taCityType);
    setTaAmount(Math.round(nextBaseTA * (1 + CURRENT_DA_RATE)));
  };

  const handleTaCityChange = (nextCity: TaCityType) => {
    setTaCityType(nextCity);
    const nextBaseTA = computeBaseTA(payLevel, basicPay, nextCity);
    setTaAmount(Math.round(nextBaseTA * (1 + CURRENT_DA_RATE)));
  };

  const handleCalculate = () => {
    const safeFF = fitmentFactor > 0 ? fitmentFactor : 1;
    const newBasic = Math.round((basicPay + msp) * safeFF);
    setCalc7Basic(basicPay);
    setCalcMsp(msp);
    setCalcFF(safeFF);
    setCalc8Basic(newBasic);
    setResultHraPct(hraPctInput);
    setResultTaAmount(taAmount);
    setResultScheme(pensionScheme);
    setHasCalculated(true);
  };

  const resultHra = Math.round(calc8Basic * (Math.max(0, resultHraPct) / 100));
  const resultTa = Math.max(0, Math.round(resultTaAmount));
  const totalGross = calc8Basic + resultHra + resultTa;
  const pensionCut =
    resultScheme === 'nps' || resultScheme === 'ups' ? Math.round(calc8Basic * 0.1) : 0;
  const netInHand = totalGross - pensionCut;

  const go = (e: React.MouseEvent, path: string, tool?: CalculatorTab, sub?: TdsSubTab) => {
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <a
        href="/8cpc"
        onClick={(e) => go(e, '/8cpc')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-violet-700 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to 8 CPC Latest News</span>
      </a>

      <header className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-semibold">
          <Calculator className="w-3.5 h-3.5" />
          <span>8CPC Calculator · Expected 2027</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          8th Pay Commission Salary Calculator 2027
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Select your 7th CPC Pay Level to view only its matching Basic Pay cells, add MSP (for defence personnel),
          choose HRA city &amp; Transport Allowance, select your pension scheme, and enter your expected fitment factor.
        </p>
      </header>

      {/* Calculator Form */}
      <section className="bg-white border border-violet-200/80 rounded-2xl p-5 sm:p-7 shadow-[0_4px_18px_rgba(109,40,217,0.06)] space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {/* 1. 7th CPC Pay Level */}
          <div>
            <label htmlFor="cpc-level" className="block text-sm font-semibold text-slate-800 mb-1.5">
              1. 7th CPC Pay Level
            </label>
            <select
              id="cpc-level"
              value={payLevel}
              onChange={(e) => handleLevelChange(e.target.value)}
              className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-xl bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600/20 focus:border-violet-600"
            >
              {PAY_LEVEL_KEYS.map((key) => (
                <option key={key} value={key}>
                  {PAY_MATRIX[key].label}
                </option>
              ))}
            </select>
            <p className="text-[11.5px] text-slate-500 mt-1">
              Basic Pay dropdown updates strictly for this Pay Level.
            </p>
          </div>

          {/* 2. Filtered Basic Pay */}
          <div>
            <label htmlFor="cpc-basic" className="block text-sm font-semibold text-slate-800 mb-1.5">
              2. 7th CPC Basic Pay (₹)
            </label>
            <select
              id="cpc-basic"
              value={basicPay}
              onChange={(e) => handleBasicChange(Number(e.target.value))}
              className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-xl bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600/20 focus:border-violet-600 tabular-nums"
            >
              {levelCells.map((amt, idx) => (
                <option key={amt} value={amt}>
                  Cell {idx + 1}: {fmt(amt)}
                </option>
              ))}
            </select>
            <p className="text-[11.5px] text-slate-500 mt-1 tabular-nums">
              Showing {levelCells.length} cell(s) for {PAY_MATRIX[payLevel].label} ({fmt(levelCells[0])} –{' '}
              {fmt(levelCells[levelCells.length - 1])}).
            </p>
          </div>

          {/* 3. MSP */}
          <div>
            <label htmlFor="cpc-msp" className="block text-sm font-semibold text-slate-800 mb-1.5">
              3. MSP (Military Service Pay — Defence)
            </label>
            <select
              id="cpc-msp"
              value={msp}
              onChange={(e) => setMsp(Number(e.target.value))}
              className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-xl bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600/20 focus:border-violet-600"
            >
              <option value={0}>Not Applicable (₹0)</option>
              <option value={5200}>JCOs / ORs (₹5,200)</option>
              <option value={10800}>MNS Officers (₹10,800)</option>
              <option value={15500}>Officers — Lt to Brig equiv. (₹15,500)</option>
            </select>
            <p className="text-[11.5px] text-slate-500 mt-1">
              Formula: (Basic + MSP) × Fitment Factor = 8th CPC Basic.
            </p>
          </div>

          {/* 4. HRA City Area */}
          <div>
            <label htmlFor="cpc-hra" className="block text-sm font-semibold text-slate-800 mb-1.5">
              4. HRA City Category
            </label>
            <select
              id="cpc-hra"
              value={hraPctInput}
              onChange={(e) => setHraPctInput(Number(e.target.value))}
              className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-xl bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600/20 focus:border-violet-600"
            >
              <option value={30}>X Area — Metro (30%)</option>
              <option value={20}>Y Area — Urban (20%)</option>
              <option value={10}>Z Area — Rural / Other (10%)</option>
              <option value={0}>Govt Accommodation Availed (0%)</option>
            </select>
            <p className="text-[11.5px] text-slate-500 mt-1">
              Current 7th CPC rules (DA &gt; 50%): X 30%, Y 20%, Z 10%, Govt Qtr 0%.
            </p>
          </div>

          {/* 5. Transport Allowance */}
          <div>
            <label htmlFor="cpc-ta-amount" className="block text-sm font-semibold text-slate-800 mb-1.5">
              5. Transport Allowance (TA — ₹ / month)
            </label>
            <div className="flex gap-2">
              <select
                aria-label="Transport Allowance city category"
                value={taCityType}
                onChange={(e) => handleTaCityChange(e.target.value as TaCityType)}
                className="w-[56%] px-3 py-2.5 text-sm border border-slate-300 rounded-xl bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600/20 focus:border-violet-600"
              >
                <option value="tpta">Higher TPTA City (19 Cities)</option>
                <option value="other">Other Places</option>
                <option value="none">Govt Transport / Nil (₹0)</option>
              </select>
              <input
                id="cpc-ta-amount"
                type="number"
                min={0}
                step={10}
                value={taAmount}
                onChange={(e) => setTaAmount(Math.max(0, Number(e.target.value) || 0))}
                className="w-[44%] px-3 py-2.5 text-sm border border-slate-300 rounded-xl bg-white text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-violet-600/20 focus:border-violet-600"
              />
            </div>
            <p className="text-[11.5px] text-slate-500 mt-1 tabular-nums">
              {taCityType === 'none'
                ? 'Government transport availed / Nil (₹0).'
                : `Auto-filled: Base ${fmt(autoBaseTA)} + 63% DA = ${fmt(autoBaseTA * (1 + CURRENT_DA_RATE))} (editable).`}
            </p>
          </div>

          {/* 6. Pension Scheme */}
          <div>
            <label htmlFor="cpc-pension" className="block text-sm font-semibold text-slate-800 mb-1.5">
              6. Pension Scheme
            </label>
            <select
              id="cpc-pension"
              value={pensionScheme}
              onChange={(e) => setPensionScheme(e.target.value as PensionScheme)}
              className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-xl bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600/20 focus:border-violet-600"
            >
              <option value="ops">OPS (Old Pension Scheme — 0% cut)</option>
              <option value="nps">NPS (10% of Basic employee contribution)</option>
              <option value="ups">UPS (Unified Pension Scheme — 10% of Basic)</option>
              <option value="nil">Nil (Defence Personnel / Not Applicable)</option>
            </select>
          </div>

          {/* 7. Expected Fitment Factor */}
          <div className="md:col-span-2">
            <label htmlFor="cpc-ff" className="block text-sm font-semibold text-slate-800 mb-1.5">
              7. Expected Fitment Factor
            </label>
            <input
              id="cpc-ff"
              type="number"
              min={1}
              max={5}
              step={0.01}
              value={fitmentFactor}
              onChange={(e) => setFitmentFactor(Number(e.target.value) || 1)}
              className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-xl bg-white text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-violet-600/20 focus:border-violet-600"
            />
            <div className="flex flex-wrap gap-2 mt-2">
              {FITMENT_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setFitmentFactor(preset)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                    Math.abs(fitmentFactor - preset) < 0.001
                      ? 'bg-violet-700 text-white border-violet-700'
                      : 'bg-violet-50 text-violet-800 border-violet-200 hover:bg-violet-100'
                  }`}
                >
                  {preset.toFixed(2)}x
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCalculate}
          className="w-full py-3.5 px-5 rounded-xl bg-violet-700 hover:bg-violet-800 text-white font-display font-bold text-base shadow-sm transition-colors cursor-pointer"
        >
          Calculate 8th CPC Salary →
        </button>
      </section>

      {/* Result Table */}
      {hasCalculated && (
        <section className="bg-white border border-violet-300 rounded-2xl overflow-hidden shadow-[0_6px_22px_rgba(109,40,217,0.09)]">
          <div className="bg-gradient-to-r from-violet-700 to-indigo-700 text-white px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg sm:text-xl font-bold">
              Estimated 8th CPC Monthly Salary
            </h2>
            <span className="font-mono text-xs bg-white/15 px-3 py-1 rounded-full tabular-nums">
              ({fmt(calc7Basic)} + {fmt(calcMsp)}) × {calcFF.toFixed(2)} = {fmt(calc8Basic)}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-violet-50 border-b border-violet-200 text-violet-950 text-xs uppercase tracking-wide">
                <tr>
                  <th className="py-3 px-4 sm:px-6 font-bold">Salary Component</th>
                  <th className="py-3 px-4 sm:px-6 font-bold">Rate / Rule (Editable)</th>
                  <th className="py-3 px-4 sm:px-6 font-bold text-right">Monthly Amount (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-violet-100">
                <tr>
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-slate-900">8th CPC Basic Pay</td>
                  <td className="py-3.5 px-4 sm:px-6 text-slate-600 font-mono text-xs sm:text-sm tabular-nums">
                    ({fmt(calc7Basic)} + {fmt(calcMsp)}) × {calcFF.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-4 sm:px-6 text-right font-bold text-slate-900 tabular-nums">
                    {fmt(calc8Basic)}
                  </td>
                </tr>

                <tr>
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-slate-900">
                    House Rent Allowance (HRA)
                  </td>
                  <td className="py-3.5 px-4 sm:px-6">
                    <label className="inline-flex items-center gap-1.5 bg-violet-50 border border-violet-300 rounded-lg px-2.5 py-1 text-xs sm:text-sm font-medium text-violet-900">
                      <span>Expected %:</span>
                      <input
                        type="number"
                        min={0}
                        max={60}
                        step={1}
                        value={resultHraPct}
                        onChange={(e) => setResultHraPct(Math.max(0, Number(e.target.value) || 0))}
                        className="w-14 bg-transparent text-right font-bold text-violet-900 focus:outline-none tabular-nums"
                      />
                      <span>%</span>
                    </label>
                  </td>
                  <td className="py-3.5 px-4 sm:px-6 text-right font-bold text-slate-900 tabular-nums">
                    {fmt(resultHra)}
                  </td>
                </tr>

                <tr>
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-slate-900">
                    Transport Allowance (TA)
                  </td>
                  <td className="py-3.5 px-4 sm:px-6">
                    <label className="inline-flex items-center gap-1 bg-violet-50 border border-violet-300 rounded-lg px-2.5 py-1 text-xs sm:text-sm font-medium text-violet-900">
                      <span>₹</span>
                      <input
                        type="number"
                        min={0}
                        step={10}
                        value={resultTaAmount}
                        onChange={(e) => setResultTaAmount(Math.max(0, Number(e.target.value) || 0))}
                        className="w-20 bg-transparent text-right font-bold text-violet-900 focus:outline-none tabular-nums"
                      />
                    </label>
                  </td>
                  <td className="py-3.5 px-4 sm:px-6 text-right font-bold text-slate-900 tabular-nums">
                    {fmt(resultTa)}
                  </td>
                </tr>

                <tr className="bg-emerald-50 border-t-2 border-emerald-200">
                  <td className="py-4 px-4 sm:px-6 font-extrabold text-emerald-900 text-base">
                    Total Gross Monthly Salary
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-emerald-800 text-xs sm:text-sm font-medium">
                    Basic + HRA + TA
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-right font-extrabold text-emerald-900 text-base sm:text-lg tabular-nums">
                    {fmt(totalGross)}
                  </td>
                </tr>

                {(resultScheme === 'nps' || resultScheme === 'ups') && (
                  <>
                    <tr className="bg-amber-50/80">
                      <td className="py-3 px-4 sm:px-6 font-semibold text-amber-900">
                        Employee Pension Deduction ({resultScheme.toUpperCase()} 10%)
                      </td>
                      <td className="py-3 px-4 sm:px-6 text-amber-800 text-xs sm:text-sm">
                        10% of 8th CPC Basic Pay
                      </td>
                      <td className="py-3 px-4 sm:px-6 text-right font-bold text-amber-900 tabular-nums">
                        − {fmt(pensionCut)}
                      </td>
                    </tr>
                    <tr className="bg-violet-50">
                      <td className="py-3.5 px-4 sm:px-6 font-extrabold text-violet-950">
                        Estimated In-Hand (Before Income Tax)
                      </td>
                      <td className="py-3.5 px-4 sm:px-6 text-violet-800 text-xs sm:text-sm font-medium">
                        Total Gross − Pension Contribution
                      </td>
                      <td className="py-3.5 px-4 sm:px-6 text-right font-extrabold text-violet-950 text-base tabular-nums">
                        {fmt(netInHand)}
                      </td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>

          <div className="px-5 sm:px-7 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-700">
            <span className="tabular-nums">
              <strong>Annual Gross Estimate:</strong> {fmt(totalGross * 12)}
            </span>
            <span className="tabular-nums">
              <strong>Basic Pay Increase:</strong> {fmt(calc8Basic - calc7Basic)} / month
            </span>
          </div>
        </section>
      )}

      {/* Comprehensive Guide Article */}
      <article className="bg-white border border-violet-200/80 rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(109,40,217,0.05)]">
        {/* Article Header Banner */}
        <header className="px-6 sm:px-8 pt-6 pb-5 border-b border-violet-100 bg-gradient-to-r from-violet-50/80 via-white to-violet-50/40">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-600 mb-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800 font-semibold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>8CPC Guide</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-violet-700 font-semibold">Last updated: 22 December 2026</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            8th Pay Commission Salary Calculator 2027: Estimate Your New Basic Pay by Level
          </h2>
        </header>

        <div className="px-6 sm:px-8 py-6 space-y-8 text-slate-700 leading-relaxed text-[15px] sm:text-base">
          {/* Top Disclaimer */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-2.5 text-sm text-amber-950 leading-relaxed">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <p>
              <strong>Disclaimer:</strong> The government has not issued any notification, fitment factor or
              clarification on 8th Pay Commission pay. This calculator gives a rough estimate using a fitment factor
              you choose. The results are not official and not guaranteed. Please do not make financial decisions
              based on them alone.
            </p>
          </div>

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
              {EIGHT_CPC_TOC.map((item) => (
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

          {/* Intro */}
          <p className="text-slate-800 text-base sm:text-[17px] leading-relaxed">
            Every central government employee, railway worker and soldier is asking the same thing: &ldquo;How much
            will my basic pay become?&rdquo; Nobody can answer that officially yet. What you can do is run a simple
            &ldquo;what if&rdquo; with our 8th Pay Commission salary calculator, and see a range instead of a guess.
            This guide explains how the tool works, what it assumes, and what is still unknown.
          </p>

          {/* Status Today */}
          <section id="status-today" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              Where the 8th Pay Commission Stands Today
            </h3>
            <p>Here is the confirmed status, without rumours:</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px]">
              <li>
                The Commission was formally constituted by a notification dated <strong>3 November 2025</strong>. It is
                chaired by <strong>Justice Ranjana Prakash Desai</strong>.
              </li>
              <li>
                The report is due within 18 months of 3 November 2025, which is around <strong>May 2027</strong>.
              </li>
              <li>
                No fitment factor has been recommended by the Commission or approved by the government so far.
              </li>
              <li>
                Based on the usual cycle, the effect would normally be expected from <strong>1 January 2026</strong>,
                but no effective date has been notified.
              </li>
            </ul>
          </section>

          {/* How It Works */}
          <section id="how-calculator-works" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              How Our 8th Pay Commission Salary Calculator Works
            </h3>
            <p>The tool follows a simple method:</p>
            <ol className="list-decimal pl-5 space-y-2 bg-violet-50/60 border border-violet-200 rounded-xl py-4 pr-4 text-sm sm:text-[15px]">
              <li>Enter your current basic pay (your pay level and cell in the 7th CPC matrix).</li>
              <li>If you get Military Service Pay (MSP), add that amount to your basic.</li>
              <li>Choose an expected fitment factor, or type your own.</li>
              <li>The tool multiplies (Basic + MSP) by the fitment factor to give an estimated new basic.</li>
              <li>Transport Allowance and HRA are kept as they are today, because the government has not declared any new rates.</li>
            </ol>
            <p>
              That last point is a limit worth knowing.{' '}
              <a
                href="/hra-exemption-calculator"
                onClick={(e) => go(e, '/hra-exemption-calculator', 'hra')}
                className={linkCls}
              >
                HRA
              </a>{' '}
              is currently a percentage of basic pay, so if basic goes up, the real HRA would normally go up too. The
              tool does not assume that, since nothing is announced. Treat the result as an estimate of basic pay
              only.
            </p>
          </section>

          {/* What Is Fitment Factor */}
          <section id="what-is-fitment-factor" className="scroll-mt-24 space-y-2.5">
            <h3 className="font-display text-xl font-bold text-slate-900">
              What Is a Fitment Factor?
            </h3>
            <p>
              It is the multiplier applied to your existing basic to get your revised basic. The 7th Pay Commission
              used <strong>2.57</strong>, and its recommendations took effect from 1 January 2016. For the 8th CPC,
              any number you see online is a demand or an analyst&apos;s estimate. Media estimates vary a lot, so we
              let you choose the factor.
            </p>
          </section>

          {/* Level-wise Salary List */}
          <section id="salary-list-level-wise" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              8th Pay Commission Salary List (Illustrative, Level-wise)
            </h3>
            <p>
              These figures are calculations, not announcements. They apply an assumed fitment factor to the 7th CPC
              entry pay of each level. The real pay matrix will round to its own cells.
            </p>
            <div className="overflow-x-auto border border-violet-200 rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-violet-50 border-b border-violet-200 text-violet-950">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold whitespace-nowrap">Pay Level</th>
                    <th className="py-2.5 px-4 font-semibold text-right whitespace-nowrap">7th CPC entry pay</th>
                    <th className="py-2.5 px-4 font-semibold text-right whitespace-nowrap">at 1.83</th>
                    <th className="py-2.5 px-4 font-semibold text-right whitespace-nowrap">at 2.28</th>
                    <th className="py-2.5 px-4 font-semibold text-right whitespace-nowrap">at 2.86</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-violet-100">
                  {ILLUSTRATIVE_LEVEL_TABLE.map((row) => (
                    <tr key={row.level} className="hover:bg-violet-50/40">
                      <td className="py-2.5 px-4 font-semibold text-slate-900 whitespace-nowrap">{row.level}</td>
                      <td className="py-2.5 px-4 text-right font-mono text-slate-700 tabular-nums">{row.entry}</td>
                      <td className="py-2.5 px-4 text-right font-mono text-slate-800 tabular-nums">{row.f183}</td>
                      <td className="py-2.5 px-4 text-right font-mono text-slate-800 tabular-nums">{row.f228}</td>
                      <td className="py-2.5 px-4 text-right font-mono font-semibold text-violet-800 tabular-nums">
                        {row.f286}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600">
              The factors 1.83, 2.28 and 2.86 are examples only. They are not forecasts.
            </p>
          </section>

          {/* Level 3 Worked Example */}
          <section id="level-3-example" className="scroll-mt-24 space-y-2.5">
            <h3 className="font-display text-xl font-bold text-slate-900">
              8th Pay Commission Salary Calculator Level 3: Worked Example
            </h3>
            <p>Take a Level 3 employee with entry basic pay of ₹21,700.</p>
            <ul className="list-disc pl-5 space-y-1.5 bg-slate-50/80 border border-slate-200 rounded-xl py-4 pr-4 text-sm sm:text-[15px]">
              <li>At a factor of 2.28: ₹21,700 × 2.28 = <strong>₹49,476</strong></li>
              <li>At a factor of 2.57: ₹21,700 × 2.57 = <strong>₹55,769</strong></li>
            </ul>
            <p>
              Your own basic may be higher than the entry cell because of annual increments. Always enter the basic
              from your latest payslip.
            </p>
          </section>

          {/* Defence & Army */}
          <section id="defence-army" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              8th CPC Salary Calculator for Defence Personnel and Army
            </h3>
            <p>
              Defence staff often ask how MSP fits in. Under the 7th CPC, MSP was <strong>₹15,500</strong> for officers
              up to Brigadier and <strong>₹5,200</strong> for JCOs and other ranks, as far as I know. As I understand
              it, it was paid separately from pay in the matrix. How the 8th CPC will treat MSP is unknown.
            </p>
            <p>
              Our tool uses a simple assumption: add MSP to basic, then multiply by the fitment factor. This gives a
              rough idea and may not match the official method.
            </p>
            <div className="space-y-2.5 bg-slate-50/80 border border-slate-200 rounded-xl p-4 text-sm sm:text-[15px]">
              <p>
                <strong>Example 1 (illustrative numbers):</strong> basic ₹30,000 + MSP ₹5,200 = ₹35,200. At 2.57, the
                estimate is <strong>₹90,464</strong>.
              </p>
              <p>
                <strong>Example 2:</strong> a Lieutenant at Level 10 entry pay of ₹56,100 + MSP ₹15,500 = ₹71,600. At
                2.57, the estimate is <strong>₹1,84,012</strong>.
              </p>
            </div>
            <p>
              Use these as a ballpark for the 8th Pay Commission salary calculator for army, not as an entitlement.
              Rank-wise pay differences can be large. If you need a printable copy, use your browser&apos;s Print
              option and save the page as a PDF.
            </p>
          </section>

          {/* Railway */}
          <section id="railway-employees" className="scroll-mt-24 space-y-2.5">
            <h3 className="font-display text-xl font-bold text-slate-900">
              8th CPC Salary Calculator for Railway Employees
            </h3>
            <p>
              Railway staff come under the same central government pay matrix and pay levels, so the process is
              identical. Select your level, enter your basic pay, choose a factor, and read your estimate.
              Railway-specific allowances, such as running allowance for loco pilots and guards, are outside this
              tool, and no changes to them have been announced.
            </p>
          </section>

          {/* Arrears */}
          <section id="arrears-calculator" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              8th Pay Commission Arrears Calculator: How to Estimate
            </h3>
            <p>
              Arrears happen when the effective date is earlier than the date the new pay reaches your payslip. If the
              government accepts the report with a retrospective date, employees would get arrears, as happened after
              the 7th Commission.
            </p>
            <div className="bg-violet-50/75 border border-violet-200 rounded-xl p-4 font-mono text-xs sm:text-sm text-violet-950">
              <strong>Simple formula:</strong> Arrears = (Monthly pay under 8th CPC − Monthly pay you actually
              received) × number of months in the gap.
            </div>
            <p>
              <strong>Example (made-up numbers):</strong> if your monthly pay under the new scale is ₹15,000 higher
              and the gap is 20 months, the arrears would be <strong>₹3,00,000</strong>.
            </p>
            <p>
              Be careful with DA. With a new pay structure, DA has traditionally started again from zero, so the net
              increase can be smaller than the headline increase in basic. Also remember that arrears may be taxable,
              and relief under tax rules may apply — check your estimated tax impact with our{' '}
              <a
                href="/tds-calculator"
                onClick={(e) => go(e, '/tds-calculator', 'tds', 'salary')}
                className={linkCls}
              >
                Salary TDS Calculator
              </a>
              .
            </p>
          </section>

          {/* When Will It Come */}
          <section id="when-will-it-come" className="scroll-mt-24 space-y-2.5">
            <h3 className="font-display text-xl font-bold text-slate-900">
              8th Pay Commission Salary: When Will It Come?
            </h3>
            <p>
              Nothing is confirmed. The report is expected by <strong>3 May 2027</strong>, and implementation is
              projected for October or November 2027. Axis Bank Research, in a report dated 3 December 2026, assumed
              implementation from October 2027 at the earliest. Those are analyst projections, not government dates.
              When asked about the effective date in Parliament in August 2026, the government replied only that the
              Commission had not yet submitted its recommendations.
            </p>
          </section>

          {/* Different Results */}
          <section id="different-results" className="scroll-mt-24 space-y-2.5">
            <h3 className="font-display text-xl font-bold text-slate-900">
              Why Do Different Calculators Show Different Results?
            </h3>
            <p>
              Other tools, such as the 8th CPC salary calculator on QMaths, may use different fitment factors, treat
              DA, HRA and MSP differently, or round to pay matrix cells. That is why numbers do not match across
              websites. Before trusting any calculator, check the assumptions it states. We list ours above.
            </p>
          </section>

          {/* FAQs */}
          <section id="eight-cpc-faqs" className="scroll-mt-24 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">FAQs</h3>
            <div className="border border-violet-200/80 rounded-xl divide-y divide-violet-100">
              {EIGHT_CPC_FAQS.map((faq, idx) => {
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

          {/* Final Word */}
          <section id="final-word" className="scroll-mt-24 space-y-2.5">
            <h3 className="font-display text-xl font-bold text-slate-900">Final Word</h3>
            <p>
              The best way to use an 8th CPC calculator is to compare a few scenarios and plan carefully, without
              counting on any single number. Come back after the report arrives in 2027, and we will update the tool
              with official figures. For formal queries, refer to the Department of Expenditure and your own pay and
              accounts office.
            </p>
          </section>

          {/* Closing Disclaimer */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <Info className="w-4 h-4 text-violet-700 shrink-0 mt-0.5" />
            <p>
              <strong>Disclaimer:</strong> No government notification or clarification on the fitment factor, pay
              matrix, allowances or effective date has been issued. All figures here are illustrative. calctax.in does
              not guarantee any result. <strong>Last updated: 22 December 2026.</strong>
            </p>
          </div>
        </div>
      </article>

      {/* Related Tools */}
      <div className="bg-white border border-violet-200/80 rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
          <ShieldCheck className="w-4 h-4 text-violet-700" />
          <span>Explore More Salary &amp; Tax Tools</span>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <a
            href="/tds-calculator"
            onClick={(e) => go(e, '/tds-calculator', 'tds', 'salary')}
            className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors"
          >
            Salary TDS Calculator
          </a>
          <a
            href="/hra-exemption-calculator"
            onClick={(e) => go(e, '/hra-exemption-calculator', 'hra')}
            className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors"
          >
            HRA Exemption Calculator
          </a>
          <a
            href="/epf-interest-calculator"
            onClick={(e) => go(e, '/epf-interest-calculator', 'epf')}
            className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors"
          >
            EPF Interest Calculator
          </a>
          <a
            href="/8cpc"
            onClick={(e) => go(e, '/8cpc')}
            className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors"
          >
            8 CPC Latest News
          </a>
        </div>
      </div>
    </div>
  );
};
