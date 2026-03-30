import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Binary, RefreshCw } from 'lucide-react';

const BinaryHexConverter: React.FC = () => {
  const { addToHistory } = useAppContext();
  const [decimal, setDecimal] = useState<string>('10');
  const [binary, setBinary] = useState<string>('1010');
  const [hex, setHex] = useState<string>('A');

  const updateFromDecimal = (val: string) => {
    setDecimal(val);
    const num = parseInt(val, 10);
    if (!isNaN(num)) {
      setBinary(num.toString(2));
      setHex(num.toString(16).toUpperCase());
    } else {
      setBinary('');
      setHex('');
    }
  };

  const updateFromBinary = (val: string) => {
    setBinary(val);
    const num = parseInt(val, 2);
    if (!isNaN(num)) {
      setDecimal(num.toString(10));
      setHex(num.toString(16).toUpperCase());
    } else {
      setDecimal('');
      setHex('');
    }
  };

  const updateFromHex = (val: string) => {
    setHex(val);
    const num = parseInt(val, 16);
    if (!isNaN(num)) {
      setDecimal(num.toString(10));
      setBinary(num.toString(2));
    } else {
      setDecimal('');
      setBinary('');
    }
  };

  const reset = () => {
    setDecimal('10');
    setBinary('1010');
    setHex('A');
  };

  useEffect(() => {
    if (decimal) {
      addToHistory({
        type: 'Binary/Hex',
        input: `Dec: ${decimal}`,
        result: `Bin: ${binary}, Hex: ${hex}`,
      });
    }
  }, [decimal, binary, hex, addToHistory]);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Decimal (Base 10)</label>
          <input
            type="number"
            value={decimal}
            onChange={(e) => updateFromDecimal(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-2 border-black/5 dark:border-white/5 rounded-2xl px-4 py-3 focus:border-emerald-500 outline-none transition-all font-mono font-bold"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Binary (Base 2)</label>
          <input
            type="text"
            value={binary}
            onChange={(e) => updateFromBinary(e.target.value.replace(/[^01]/g, ''))}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-2 border-black/5 dark:border-white/5 rounded-2xl px-4 py-3 focus:border-emerald-500 outline-none transition-all font-mono font-bold"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Hexadecimal (Base 16)</label>
          <input
            type="text"
            value={hex}
            onChange={(e) => updateFromHex(e.target.value.toUpperCase().replace(/[^0-9A-F]/g, ''))}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-2 border-black/5 dark:border-white/5 rounded-2xl px-4 py-3 focus:border-emerald-500 outline-none transition-all font-mono font-bold"
          />
        </div>
      </div>

      <button
        onClick={reset}
        className="w-full py-4 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 rounded-2xl font-bold hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all flex items-center justify-center gap-2"
      >
        <RefreshCw className="w-5 h-5" /> Reset Values
      </button>

      <div className="bg-emerald-50 dark:bg-emerald-500/10 rounded-3xl p-6 border border-emerald-500/20">
        <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400">
          <Binary className="w-5 h-5" />
          <span className="text-sm font-bold uppercase tracking-widest">Conversion Info</span>
        </div>
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
          Decimal is base 10, Binary is base 2 (0 and 1), and Hexadecimal is base 16 (0-9 and A-F).
        </p>
      </div>
    </div>
  );
};

export default BinaryHexConverter;
