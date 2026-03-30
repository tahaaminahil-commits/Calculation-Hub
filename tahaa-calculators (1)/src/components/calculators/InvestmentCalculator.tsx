import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { TrendingUp, RefreshCw } from 'lucide-react';

const InvestmentCalculator: React.FC = () => {
  const { addToHistory } = useAppContext();
  const [principal, setPrincipal] = useState<string>('1000');
  const [rate, setRate] = useState<string>('5');
  const [years, setYears] = useState<string>('10');
  const [contribution, setContribution] = useState<string>('100');
  const [frequency, setFrequency] = useState<'monthly' | 'annually'>('monthly');
  const [result, setResult] = useState<{ futureValue: number; totalContributions: number; totalInterest: number } | null>(null);

  const calculate = () => {
    const P = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const t = parseFloat(years);
    const PMT = parseFloat(contribution);
    const n = frequency === 'monthly' ? 12 : 1;

    if (isNaN(P) || isNaN(r) || isNaN(t) || isNaN(PMT)) return;

    // Future Value of Principal: P * (1 + r/n)^(n*t)
    const fvPrincipal = P * Math.pow(1 + r / n, n * t);

    // Future Value of Series: PMT * (((1 + r/n)^(n*t) - 1) / (r/n))
    const fvSeries = PMT * ((Math.pow(1 + r / n, n * t) - 1) / (r / n));

    const futureValue = fvPrincipal + fvSeries;
    const totalContributions = P + (PMT * n * t);
    const totalInterest = futureValue - totalContributions;

    setResult({
      futureValue,
      totalContributions,
      totalInterest,
    });

    addToHistory({
      type: 'Investment',
      input: `${P} at ${rate}% for ${t}y, ${PMT}/${frequency}`,
      result: `$${futureValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}`,
    });
  };

  const reset = () => {
    setPrincipal('1000');
    setRate('5');
    setYears('10');
    setContribution('100');
    setFrequency('monthly');
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Initial Investment ($)</label>
          <input
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-2 border-black/5 dark:border-white/5 rounded-2xl px-4 py-3 focus:border-emerald-500 outline-none transition-all font-bold"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Annual Interest Rate (%)</label>
          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-2 border-black/5 dark:border-white/5 rounded-2xl px-4 py-3 focus:border-emerald-500 outline-none transition-all font-bold"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Years to Grow</label>
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-2 border-black/5 dark:border-white/5 rounded-2xl px-4 py-3 focus:border-emerald-500 outline-none transition-all font-bold"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Contribution ($)</label>
          <input
            type="number"
            value={contribution}
            onChange={(e) => setContribution(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-2 border-black/5 dark:border-white/5 rounded-2xl px-4 py-3 focus:border-emerald-500 outline-none transition-all font-bold"
          />
        </div>
      </div>

      <div className="flex gap-2">
        {(['monthly', 'annually'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFrequency(f)}
            className={`flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
              frequency === f
                ? 'bg-emerald-500 text-white'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-700'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="flex gap-4">
        <button
          onClick={calculate}
          className="flex-grow py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
        >
          <TrendingUp className="w-5 h-5" /> Calculate Future Value
        </button>
        <button
          onClick={reset}
          className="p-4 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 rounded-2xl hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all"
          title="Reset Values"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      {result && (
        <div className="bg-emerald-50 dark:bg-emerald-500/10 rounded-3xl p-6 border border-emerald-500/20 space-y-4">
          <div className="text-center">
            <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mb-1">Future Value</div>
            <div className="text-4xl font-black text-emerald-600 dark:text-emerald-400">
              ${result.futureValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-emerald-500/10">
            <div>
              <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Total Contributions</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-white">
                ${result.totalContributions.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Total Interest</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-white">
                ${result.totalInterest.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvestmentCalculator;
