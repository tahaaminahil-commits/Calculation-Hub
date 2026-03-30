import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Flame, RefreshCw } from 'lucide-react';

const BMRCalculator: React.FC = () => {
  const { addToHistory } = useAppContext();
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [weight, setWeight] = useState<string>('70');
  const [height, setHeight] = useState<string>('175');
  const [age, setAge] = useState<string>('25');
  const [activity, setActivity] = useState<number>(1.2);
  const [result, setResult] = useState<{ bmr: number; tdee: number } | null>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);

    if (isNaN(w) || isNaN(h) || isNaN(a)) return;

    let bmr;
    if (gender === 'male') {
      bmr = 88.362 + (13.397 * w) + (4.799 * h) - (5.677 * a);
    } else {
      bmr = 447.593 + (9.247 * w) + (3.098 * h) - (4.330 * a);
    }

    const tdee = bmr * activity;

    setResult({ bmr, tdee });

    addToHistory({
      type: 'BMR',
      input: `${gender}, ${w}kg, ${h}cm, ${a}y`,
      result: `${Math.round(bmr)} kcal`,
    });
  };

  const reset = () => {
    setGender('male');
    setWeight('70');
    setHeight('175');
    setAge('25');
    setActivity(1.2);
    setResult(null);
  };

  const activityLevels = [
    { label: 'Sedentary', value: 1.2 },
    { label: 'Lightly Active', value: 1.375 },
    { label: 'Moderately Active', value: 1.55 },
    { label: 'Very Active', value: 1.725 },
    { label: 'Extra Active', value: 1.9 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        {(['male', 'female'] as const).map((g) => (
          <button
            key={g}
            onClick={() => setGender(g)}
            className={`flex-1 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all ${
              gender === g
                ? 'bg-emerald-500 text-white'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-700'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Weight (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-2 border-black/5 dark:border-white/5 rounded-2xl px-4 py-3 focus:border-emerald-500 outline-none transition-all font-bold"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Height (cm)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-2 border-black/5 dark:border-white/5 rounded-2xl px-4 py-3 focus:border-emerald-500 outline-none transition-all font-bold"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Age (years)</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-2 border-black/5 dark:border-white/5 rounded-2xl px-4 py-3 focus:border-emerald-500 outline-none transition-all font-bold"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Activity Level</label>
        <select
          value={activity}
          onChange={(e) => setActivity(parseFloat(e.target.value))}
          className="w-full bg-zinc-50 dark:bg-zinc-800 border-2 border-black/5 dark:border-white/5 rounded-2xl px-4 py-3 focus:border-emerald-500 outline-none transition-all font-bold"
        >
          {activityLevels.map((lvl) => (
            <option key={lvl.value} value={lvl.value}>{lvl.label}</option>
          ))}
        </select>
      </div>

      <div className="flex gap-4">
        <button
          onClick={calculate}
          className="flex-grow py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
        >
          <Flame className="w-5 h-5" /> Calculate BMR & TDEE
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
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mb-1">BMR (Basal Rate)</div>
              <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
                {Math.round(result.bmr)} <span className="text-sm">kcal</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mb-1">TDEE (Daily Needs)</div>
              <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
                {Math.round(result.tdee)} <span className="text-sm">kcal</span>
              </div>
            </div>
          </div>
          <p className="text-[10px] text-zinc-500 dark:text-zinc-400 text-center uppercase tracking-widest">
            BMR is what you burn at rest. TDEE includes your activity.
          </p>
        </div>
      )}
    </div>
  );
};

export default BMRCalculator;
