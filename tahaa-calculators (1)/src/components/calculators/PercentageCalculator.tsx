import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';

import { RefreshCw } from 'lucide-react';

const PercentageCalculator: React.FC = () => {
  const [val1, setVal1] = useState('');
  const [val2, setVal2] = useState('');
  const [type, setType] = useState<'of' | 'increase' | 'what'>('of');
  const [result, setResult] = useState<string | null>(null);
  const { addToHistory } = useAppContext();

  const reset = () => {
    setVal1('');
    setVal2('');
    setResult(null);
  };

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const v1 = parseFloat(val1);
    const v2 = parseFloat(val2);
    let res = 0;

    if (isNaN(v1) || isNaN(v2)) return;

    switch (type) {
      case 'of':
        res = (v1 / 100) * v2;
        setResult(`${v1}% of ${v2} is ${res}`);
        break;
      case 'increase':
        res = ((v2 - v1) / v1) * 100;
        setResult(`${v1} to ${v2} is ${res.toFixed(2)}% increase`);
        break;
      case 'what':
        res = (v1 / v2) * 100;
        setResult(`${v1} is ${res.toFixed(2)}% of ${v2}`);
        break;
    }

    addToHistory({
      type: 'Percentage',
      input: `${v1}, ${v2} (${type})`,
      result: res.toFixed(2),
    });
  };

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-black/5 dark:border-white/10 shadow-lg">
      <div className="flex gap-2 mb-8 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
        {(['of', 'increase', 'what'] as const).map((t) => (
          <button
            key={t}
            onClick={() => { setType(t); setResult(null); }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              type === t ? 'bg-white dark:bg-zinc-700 text-emerald-500 shadow-sm' : 'text-zinc-500'
            }`}
          >
            {t === 'of' ? '% of X' : t === 'increase' ? '% Change' : 'X is ?% of Y'}
          </button>
        ))}
      </div>

      <form onSubmit={calculate} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
              {type === 'of' ? 'Percentage (%)' : type === 'increase' ? 'Old Value' : 'Value X'}
            </label>
            <input
              type="number"
              value={val1}
              onChange={(e) => setVal1(e.target.value)}
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
              {type === 'of' ? 'Of Value' : type === 'increase' ? 'New Value' : 'Value Y'}
            </label>
            <input
              type="number"
              value={val2}
              onChange={(e) => setVal2(e.target.value)}
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              required
            />
          </div>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-grow py-4 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all"
          >
            Calculate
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
          <div className="mt-6 p-6 bg-emerald-50 dark:bg-emerald-500/10 rounded-2xl text-center border border-emerald-500/20">
            <div className="text-xl font-bold text-zinc-900 dark:text-white">{result}</div>
          </div>
        )}
      </form>
    </div>
  );
};

export default PercentageCalculator;
