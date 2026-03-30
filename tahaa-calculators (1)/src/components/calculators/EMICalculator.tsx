import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';

import { RefreshCw } from 'lucide-react';

const EMICalculator: React.FC = () => {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [result, setResult] = useState<{ emi: number; totalInterest: number; totalPayment: number } | null>(null);
  const { addToHistory } = useAppContext();

  const reset = () => {
    setAmount('');
    setRate('');
    setTenure('');
    setResult(null);
  };

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const P = parseFloat(amount);
    const r = parseFloat(rate) / 12 / 100;
    const n = parseFloat(tenure);

    if (P > 0 && r > 0 && n > 0) {
      const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalPayment = emi * n;
      const totalInterest = totalPayment - P;

      setResult({
        emi: Math.round(emi),
        totalInterest: Math.round(totalInterest),
        totalPayment: Math.round(totalPayment),
      });
      
      addToHistory({
        type: 'EMI',
        input: `${amount} @ ${rate}% for ${tenure}m`,
        result: `${Math.round(emi)}/mo`,
      });
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <form onSubmit={calculate} className="space-y-6 bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-black/5 dark:border-white/10 shadow-lg">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Loan Amount ($)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="e.g. 10000"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Interest Rate (% p.a.)</label>
            <input
              type="number"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="e.g. 7.5"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Tenure (Months)</label>
            <input
              type="number"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="e.g. 24"
              required
            />
          </div>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-grow py-4 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
          >
            Calculate EMI
          </button>
          <button
            type="button"
            onClick={reset}
            className="p-4 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all"
            title="Reset Values"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>

        {result && (
          <div className="mt-8 space-y-4">
            <div className="bg-emerald-50 dark:bg-emerald-500/10 p-6 rounded-2xl text-center border border-emerald-500/20">
              <div className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-1">Monthly EMI</div>
              <div className="text-4xl font-bold text-emerald-600 dark:text-emerald-400">${result.emi.toLocaleString()}</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-50 dark:bg-zinc-800 p-4 rounded-xl border border-black/5 dark:border-white/10">
                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Total Interest</div>
                <div className="text-lg font-bold text-zinc-900 dark:text-white">${result.totalInterest.toLocaleString()}</div>
              </div>
              <div className="bg-zinc-50 dark:bg-zinc-800 p-4 rounded-xl border border-black/5 dark:border-white/10">
                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Total Payment</div>
                <div className="text-lg font-bold text-zinc-900 dark:text-white">${result.totalPayment.toLocaleString()}</div>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default EMICalculator;
