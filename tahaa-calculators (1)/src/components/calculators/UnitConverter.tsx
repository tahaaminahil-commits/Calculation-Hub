import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { ArrowRightLeft, RefreshCw } from 'lucide-react';

const UnitConverter: React.FC = () => {
  const [value, setValue] = useState('');
  const [fromUnit, setFromUnit] = useState('meters');
  const [toUnit, setToUnit] = useState('feet');
  const [result, setResult] = useState<number | null>(null);
  const { addToHistory } = useAppContext();

  const reset = () => {
    setValue('');
    setFromUnit('meters');
    setToUnit('feet');
    setResult(null);
  };

  const conversions: Record<string, number> = {
    meters: 1,
    feet: 3.28084,
    kilometers: 0.001,
    miles: 0.000621371,
    inches: 39.3701,
    centimeters: 100,
  };

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(value);
    if (isNaN(val)) return;

    // Convert to base (meters) then to target
    const inMeters = val / conversions[fromUnit];
    const res = inMeters * conversions[toUnit];
    
    setResult(parseFloat(res.toFixed(4)));
    addToHistory({
      type: 'Unit Converter',
      input: `${value} ${fromUnit}`,
      result: `${res.toFixed(2)} ${toUnit}`,
    });
  };

  const swap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    setResult(null);
  };

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-black/5 dark:border-white/10 shadow-lg">
      <form onSubmit={calculate} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Value</label>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
            placeholder="Enter value"
            required
          />
        </div>

        <div className="flex items-center gap-4">
          <div className="flex-1">
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">From</label>
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
            >
              {Object.keys(conversions).map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
          
          <button
            type="button"
            onClick={swap}
            className="mt-6 p-3 bg-zinc-100 dark:bg-zinc-800 rounded-full text-zinc-500 hover:text-emerald-500 transition-colors"
          >
            <ArrowRightLeft className="w-5 h-5" />
          </button>

          <div className="flex-1">
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">To</label>
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
            >
              {Object.keys(conversions).map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-grow py-4 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all"
          >
            Convert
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

        {result !== null && (
          <div className="mt-6 p-8 bg-emerald-50 dark:bg-emerald-500/10 rounded-2xl text-center border border-emerald-500/20">
            <div className="text-sm text-zinc-500 dark:text-zinc-400 mb-1">{value} {fromUnit} =</div>
            <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{result} {toUnit}</div>
          </div>
        )}
      </form>
    </div>
  );
};

export default UnitConverter;
