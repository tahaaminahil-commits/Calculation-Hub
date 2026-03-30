import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Coffee, Users, RefreshCw } from 'lucide-react';

const TipCalculator: React.FC = () => {
  const [bill, setBill] = useState('');
  const [tipPercent, setTipPercent] = useState('15');
  const [people, setPeople] = useState('1');
  const [result, setResult] = useState<{ tipAmount: number; totalAmount: number; perPerson: number } | null>(null);
  const { addToHistory } = useAppContext();

  const reset = () => {
    setBill('');
    setTipPercent('15');
    setPeople('1');
    setResult(null);
  };

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const b = parseFloat(bill);
    const t = parseFloat(tipPercent);
    const p = parseInt(people);

    if (b > 0 && t >= 0 && p > 0) {
      const tipAmount = (b * t) / 100;
      const totalAmount = b + tipAmount;
      const perPerson = totalAmount / p;

      setResult({
        tipAmount: parseFloat(tipAmount.toFixed(2)),
        totalAmount: parseFloat(totalAmount.toFixed(2)),
        perPerson: parseFloat(perPerson.toFixed(2)),
      });

      addToHistory({
        type: 'Tip',
        input: `$${b} bill, ${t}% tip`,
        result: `$${perPerson.toFixed(2)}/person`,
      });
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <form onSubmit={calculate} className="space-y-6 bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-black/5 dark:border-white/10 shadow-lg">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Total Bill ($)</label>
            <input
              type="number"
              step="0.01"
              value={bill}
              onChange={(e) => setBill(e.target.value)}
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="e.g. 50.00"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Tip Percentage (%)</label>
            <div className="grid grid-cols-4 gap-2">
              {['10', '15', '20', '25'].map((percent) => (
                <button
                  key={percent}
                  type="button"
                  onClick={() => setTipPercent(percent)}
                  className={`py-2 text-sm font-bold rounded-lg border transition-all ${
                    tipPercent === percent 
                      ? 'bg-emerald-500 border-emerald-500 text-white' 
                      : 'bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:border-emerald-500'
                  }`}
                >
                  {percent}%
                </button>
              ))}
            </div>
            <input
              type="number"
              value={tipPercent}
              onChange={(e) => setTipPercent(e.target.value)}
              className="w-full mt-2 p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="Custom %"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Number of People</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Users className="h-4 w-4 text-zinc-400" />
              </div>
              <input
                type="number"
                min="1"
                value={people}
                onChange={(e) => setPeople(e.target.value)}
                className="w-full pl-10 p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                required
              />
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-grow py-4 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
          >
            Calculate Split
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
              <div className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-1">Per Person</div>
              <div className="text-4xl font-bold text-emerald-600 dark:text-emerald-400">${result.perPerson.toLocaleString()}</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-50 dark:bg-zinc-800 p-4 rounded-xl border border-black/5 dark:border-white/10">
                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Total Tip</div>
                <div className="text-lg font-bold text-zinc-900 dark:text-white">${result.tipAmount.toLocaleString()}</div>
              </div>
              <div className="bg-zinc-50 dark:bg-zinc-800 p-4 rounded-xl border border-black/5 dark:border-white/10">
                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Total Bill</div>
                <div className="text-lg font-bold text-zinc-900 dark:text-white">${result.totalAmount.toLocaleString()}</div>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default TipCalculator;
