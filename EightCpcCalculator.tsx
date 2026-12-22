import React, { useMemo, useState } from 'react';
import { ArrowLeft, Calculator, Info, ShieldCheck } from 'lucide-react';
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

      {/* Disclaimer & Related Tools */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
        <Info className="w-4 h-4 text-violet-700 shrink-0 mt-0.5" />
        <p>
          <strong>Note:</strong> This calculator provides estimates based on your chosen fitment factor and current 7th
          CPC rules (TA includes 63% DA w.e.f. 1 July 2026). Official 8th Pay Commission rates will be announced by the
          Government of India.
        </p>
      </div>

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
