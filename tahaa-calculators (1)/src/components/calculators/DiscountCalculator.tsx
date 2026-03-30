import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Tag, RefreshCw } from 'lucide-react';

const DiscountCalculator: React.FC = () => {
  const [originalPrice, setOriginalPrice] = useState('');
  const [discountPercent, setDiscountPercent] = useState('');
  const [taxPercent, setTaxPercent] = useState('0');
  const [result, setResult] = useState<{ savings: number; finalPrice: number; taxAmount: number } | null>(null);
  const { addToHistory } = useAppContext();

  const reset = () => {
    setOriginalPrice('');
    setDiscountPercent('');
    setTaxPercent('0');
    setResult(null);
  };

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const price = parseFloat(originalPrice);
    const discount = parseFloat(discountPercent);
    const tax = parseFloat(taxPercent);

    if (price > 0 && discount >= 0 && tax >= 0) {
      const savings = (price * discount) / 100;
      const discountedPrice = price - savings;
      const taxAmount = (discountedPrice * tax) / 100;
      const finalPrice = discountedPrice + taxAmount;

      setResult({
        savings: parseFloat(savings.toFixed(2)),
        taxAmount: parseFloat(taxAmount.toFixed(2)),
        finalPrice: parseFloat(finalPrice.toFixed(2)),
      });

      addToHistory({
        type: 'Discount',
        input: `$${price} with ${discount}% off`,
        result: `$${finalPrice.toFixed(2)}`,
      });
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <form onSubmit={calculate} className="space-y-6 bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-black/5 dark:border-white/10 shadow-lg">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Original Price ($)</label>
            <input
              type="number"
              step="0.01"
              value={originalPrice}
              onChange={(e) => setOriginalPrice(e.target.value)}
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="e.g. 99.99"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Discount (%)</label>
            <input
              type="number"
              step="0.1"
              value={discountPercent}
              onChange={(e) => setDiscountPercent(e.target.value)}
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="e.g. 20"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Tax (%)</label>
            <input
              type="number"
              step="0.1"
              value={taxPercent}
              onChange={(e) => setTaxPercent(e.target.value)}
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="e.g. 8.5"
            />
          </div>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-grow py-4 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
          >
            Calculate Discount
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
              <div className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-1">Final Price</div>
              <div className="text-4xl font-bold text-emerald-600 dark:text-emerald-400">${result.finalPrice.toLocaleString()}</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-50 dark:bg-zinc-800 p-4 rounded-xl border border-black/5 dark:border-white/10">
                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">You Save</div>
                <div className="text-lg font-bold text-emerald-500">${result.savings.toLocaleString()}</div>
              </div>
              <div className="bg-zinc-50 dark:bg-zinc-800 p-4 rounded-xl border border-black/5 dark:border-white/10">
                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Tax Amount</div>
                <div className="text-lg font-bold text-zinc-900 dark:text-white">${result.taxAmount.toLocaleString()}</div>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default DiscountCalculator;
