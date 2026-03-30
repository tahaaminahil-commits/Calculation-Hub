import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Calendar, RefreshCw } from 'lucide-react';

const AgeCalculator: React.FC = () => {
  const [birthDate, setBirthDate] = useState('');
  const [result, setResult] = useState<{ years: number; months: number; days: number } | null>(null);
  const { addToHistory } = useAppContext();

  const reset = () => {
    setBirthDate('');
    setResult(null);
  };

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!birthDate) return;

    const birth = new Date(birthDate);
    const now = new Date();

    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    setResult({ years, months, days });
    addToHistory({
      type: 'Age',
      input: birthDate,
      result: `${years}y ${months}m ${days}d`,
    });
  };

  return (
    <div className="max-w-md mx-auto">
      <form onSubmit={calculate} className="space-y-6 bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-black/5 dark:border-white/10 shadow-lg">
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Date of Birth</label>
          <input
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-zinc-900 dark:text-white"
            required
          />
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-grow py-4 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
          >
            Calculate Age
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
          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="bg-emerald-50 dark:bg-emerald-500/10 p-4 rounded-2xl text-center border border-emerald-500/20">
              <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{result.years}</div>
              <div className="text-[10px] uppercase font-bold text-zinc-500 dark:text-zinc-400">Years</div>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-500/10 p-4 rounded-2xl text-center border border-emerald-500/20">
              <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{result.months}</div>
              <div className="text-[10px] uppercase font-bold text-zinc-500 dark:text-zinc-400">Months</div>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-500/10 p-4 rounded-2xl text-center border border-emerald-500/20">
              <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{result.days}</div>
              <div className="text-[10px] uppercase font-bold text-zinc-500 dark:text-zinc-400">Days</div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default AgeCalculator;
