import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Home, RefreshCw } from 'lucide-react';

const MortgageCalculator: React.FC = () => {
  const { addToHistory } = useAppContext();
  const [homePrice, setHomePrice] = useState<string>('300000');
  const [downPayment, setDownPayment] = useState<string>('60000');
  const [interestRate, setInterestRate] = useState<string>('6.5');
  const [loanTerm, setLoanTerm] = useState<string>('30');
  const [propertyTax, setPropertyTax] = useState<string>('1.2');
  const [insurance, setInsurance] = useState<string>('1200');
  const [result, setResult] = useState<{ monthlyPayment: number; principalInterest: number; propertyTax: number; insurance: number } | null>(null);

  const calculate = () => {
    const price = parseFloat(homePrice);
    const down = parseFloat(downPayment);
    const rate = parseFloat(interestRate) / 100 / 12;
    const term = parseFloat(loanTerm) * 12;
    const taxRate = parseFloat(propertyTax) / 100 / 12;
    const annualInsurance = parseFloat(insurance) / 12;

    if (isNaN(price) || isNaN(down) || isNaN(rate) || isNaN(term)) return;

    const principal = price - down;
    const pi = (principal * rate * Math.pow(1 + rate, term)) / (Math.pow(1 + rate, term) - 1);
    const tax = price * taxRate;
    const monthlyPayment = pi + tax + annualInsurance;

    setResult({
      monthlyPayment,
      principalInterest: pi,
      propertyTax: tax,
      insurance: annualInsurance,
    });

    addToHistory({
      type: 'Mortgage',
      input: `$${price} with $${down} down, ${interestRate}% for ${loanTerm}y`,
      result: `$${monthlyPayment.toLocaleString(undefined, { maximumFractionDigits: 2 })}/mo`,
    });
  };

  const reset = () => {
    setHomePrice('300000');
    setDownPayment('60000');
    setInterestRate('6.5');
    setLoanTerm('30');
    setPropertyTax('1.2');
    setInsurance('1200');
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Home Price ($)</label>
          <input
            type="number"
            value={homePrice}
            onChange={(e) => setHomePrice(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-2 border-black/5 dark:border-white/5 rounded-2xl px-4 py-3 focus:border-emerald-500 outline-none transition-all font-bold"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Down Payment ($)</label>
          <input
            type="number"
            value={downPayment}
            onChange={(e) => setDownPayment(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-2 border-black/5 dark:border-white/5 rounded-2xl px-4 py-3 focus:border-emerald-500 outline-none transition-all font-bold"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Interest Rate (%)</label>
          <input
            type="number"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-2 border-black/5 dark:border-white/5 rounded-2xl px-4 py-3 focus:border-emerald-500 outline-none transition-all font-bold"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Loan Term (Years)</label>
          <input
            type="number"
            value={loanTerm}
            onChange={(e) => setLoanTerm(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-2 border-black/5 dark:border-white/5 rounded-2xl px-4 py-3 focus:border-emerald-500 outline-none transition-all font-bold"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Property Tax (%)</label>
          <input
            type="number"
            value={propertyTax}
            onChange={(e) => setPropertyTax(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-2 border-black/5 dark:border-white/5 rounded-2xl px-4 py-3 focus:border-emerald-500 outline-none transition-all font-bold"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Annual Insurance ($)</label>
          <input
            type="number"
            value={insurance}
            onChange={(e) => setInsurance(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-2 border-black/5 dark:border-white/5 rounded-2xl px-4 py-3 focus:border-emerald-500 outline-none transition-all font-bold"
          />
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={calculate}
          className="flex-grow py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
        >
          <Home className="w-5 h-5" /> Calculate Monthly Payment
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
          <div className="text-center">
            <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mb-1">Monthly Payment</div>
            <div className="text-4xl font-black text-emerald-600 dark:text-emerald-400">
              ${result.monthlyPayment.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-emerald-500/10">
            <div className="text-center">
              <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">P & I</div>
              <div className="text-sm font-bold text-zinc-900 dark:text-white">
                ${result.principalInterest.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </div>
            </div>
            <div className="text-center">
              <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Tax</div>
              <div className="text-sm font-bold text-zinc-900 dark:text-white">
                ${result.propertyTax.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </div>
            </div>
            <div className="text-center">
              <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Insurance</div>
              <div className="text-sm font-bold text-zinc-900 dark:text-white">
                ${result.insurance.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MortgageCalculator;
