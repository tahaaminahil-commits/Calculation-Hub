import React, { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { Globe, ArrowRightLeft, RefreshCw, History as HistoryIcon } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const CURRENCIES = [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'Fr' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
  { code: 'PKR', name: 'Pakistani Rupee', symbol: 'Rs' },
];

const CurrencyConverter: React.FC = () => {
  const { addToHistory } = useAppContext();
  const [amount, setAmount] = useState<string>('100');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('PKR');
  const [rates, setRates] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`);
        if (!response.ok) throw new Error('Failed to fetch rates');
        const data = await response.json();
        setRates(data.rates);
        setError(null);
      } catch (err) {
        setError('Error fetching exchange rates. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRates();
  }, [fromCurrency]);

  const handleConvert = () => {
    if (!amount || isNaN(Number(amount)) || !rates[toCurrency]) return;
    
    const result = (Number(amount) * rates[toCurrency]).toFixed(2);
    const fromSymbol = CURRENCIES.find(c => c.code === fromCurrency)?.symbol || '';
    const toSymbol = CURRENCIES.find(c => c.code === toCurrency)?.symbol || '';
    
    addToHistory({
      type: 'Currency',
      input: `${fromSymbol}${amount} ${fromCurrency} to ${toCurrency}`,
      result: `${toSymbol}${result} ${toCurrency}`,
    });
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const reset = () => {
    setAmount('100');
    setFromCurrency('USD');
    setToCurrency('PKR');
    setError(null);
  };

  const convertedAmount = amount && rates[toCurrency] 
    ? (Number(amount) * rates[toCurrency]).toFixed(2) 
    : '0.00';

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-zinc-400 uppercase tracking-widest mb-2">Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 font-bold">
                {CURRENCIES.find(c => c.code === fromCurrency)?.symbol}
              </span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-10 pr-4 py-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-2xl text-xl font-bold focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1 w-full">
              <label className="block text-sm font-bold text-zinc-400 uppercase tracking-widest mb-2">From</label>
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                className="w-full p-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {CURRENCIES.map(c => (
                  <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                ))}
              </select>
            </div>

            <button
              onClick={swapCurrencies}
              className="mt-6 p-4 bg-zinc-100 dark:bg-zinc-800 rounded-2xl text-zinc-400 hover:text-emerald-500 transition-all"
            >
              <ArrowRightLeft className="w-6 h-6" />
            </button>

            <div className="flex-1 w-full">
              <label className="block text-sm font-bold text-zinc-400 uppercase tracking-widest mb-2">To</label>
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                className="w-full p-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {CURRENCIES.map(c => (
                  <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleConvert}
              disabled={loading}
              className="flex-grow py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : 'Convert Currency'}
            </button>
            <button
              onClick={reset}
              className="p-4 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 rounded-2xl hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all"
              title="Reset Values"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="bg-zinc-50 dark:bg-zinc-900 rounded-[2rem] p-8 flex flex-col items-center justify-center text-center border border-black/5 dark:border-white/10">
          {error ? (
            <p className="text-red-500 font-medium">{error}</p>
          ) : (
            <>
              <div className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-2">Result</div>
              <div className="text-5xl font-black text-emerald-500 mb-2">
                {CURRENCIES.find(c => c.code === toCurrency)?.symbol}{convertedAmount}
              </div>
              <div className="text-sm text-zinc-500 font-medium">
                1 {fromCurrency} = {rates[toCurrency]?.toFixed(4)} {toCurrency}
              </div>
              <div className="mt-8 p-4 bg-white dark:bg-zinc-800 rounded-2xl border border-black/5 dark:border-white/10 w-full">
                <div className="flex items-center gap-2 text-zinc-400 mb-2">
                  <Globe className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Live Rates</span>
                </div>
                <p className="text-xs text-zinc-500 italic">
                  Rates are updated automatically based on global market data.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;
