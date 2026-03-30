import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Activity, RefreshCw } from 'lucide-react';

const BMICalculator: React.FC = () => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState<{ bmi: number; status: string } | null>(null);
  const { addToHistory } = useAppContext();

  const reset = () => {
    setWeight('');
    setHeight('');
    setResult(null);
  };

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100; // cm to m
    
    if (w > 0 && h > 0) {
      const bmi = parseFloat((w / (h * h)).toFixed(1));
      let status = '';
      if (bmi < 18.5) status = 'Underweight';
      else if (bmi < 25) status = 'Normal weight';
      else if (bmi < 30) status = 'Overweight';
      else status = 'Obese';

      setResult({ bmi, status });
      addToHistory({
        type: 'BMI',
        input: `${weight}kg, ${height}cm`,
        result: `${bmi} (${status})`,
      });
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <form onSubmit={calculate} className="space-y-6 bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-black/5 dark:border-white/10 shadow-lg">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="e.g. 70"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Height (cm)</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="e.g. 175"
              required
            />
          </div>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-grow py-4 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
          >
            Calculate BMI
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
          <div className="mt-8 p-6 bg-emerald-50 dark:bg-emerald-500/10 rounded-2xl text-center border border-emerald-500/20">
            <div className="text-4xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">{result.bmi}</div>
            <div className="text-lg font-bold text-zinc-900 dark:text-white mb-1">{result.status}</div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              A healthy BMI range is between 18.5 and 24.9.
            </p>
          </div>
        )}
      </form>
    </div>
  );
};

export default BMICalculator;
