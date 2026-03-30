import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Delete, RotateCcw, Equal } from 'lucide-react';
import { cn } from '../../lib/utils';

const BasicCalculator: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [prev, setPrev] = useState('');
  const [op, setOp] = useState('');
  const { addToHistory } = useAppContext();

  const handleNumber = (num: string) => {
    setDisplay(prev => prev === '0' ? num : prev + num);
  };

  const handleOp = (operator: string) => {
    setPrev(display);
    setOp(operator);
    setDisplay('0');
  };

  const calculate = () => {
    const p = parseFloat(prev);
    const c = parseFloat(display);
    let res = 0;
    
    switch (op) {
      case '+': res = p + c; break;
      case '-': res = p - c; break;
      case '*': res = p * c; break;
      case '/': res = p / c; break;
      default: return;
    }

    const resultStr = res.toString();
    addToHistory({
      type: 'Basic',
      input: `${prev} ${op} ${display}`,
      result: resultStr,
    });
    setDisplay(resultStr);
    setPrev('');
    setOp('');
  };

  const clear = () => {
    setDisplay('0');
    setPrev('');
    setOp('');
  };

  const buttons = [
    '7', '8', '9', '/',
    '4', '5', '6', '*',
    '1', '2', '3', '-',
    '0', '.', '=', '+'
  ];

  return (
    <div className="max-w-xs mx-auto bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-black/5 dark:border-white/10 shadow-lg">
      <div className="bg-zinc-100 dark:bg-zinc-800 rounded-2xl p-6 mb-6 text-right">
        <div className="text-xs text-zinc-400 h-4 mb-1">{prev} {op}</div>
        <div className="text-3xl font-bold text-zinc-900 dark:text-white truncate">{display}</div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        <button
          onClick={clear}
          className="col-span-2 p-4 bg-red-50 dark:bg-red-500/10 text-red-500 rounded-xl font-bold hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4" /> Clear
        </button>
        <button
          onClick={() => setDisplay(prev => prev.length > 1 ? prev.slice(0, -1) : '0')}
          className="col-span-2 p-4 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-xl font-bold hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
        >
          <Delete className="w-4 h-4" /> Del
        </button>

        {buttons.map((btn) => (
          <button
            key={btn}
            onClick={() => {
              if (btn === '=') calculate();
              else if (['+', '-', '*', '/'].includes(btn)) handleOp(btn);
              else handleNumber(btn);
            }}
            className={cn(
              "p-4 rounded-xl font-bold transition-all active:scale-95",
              btn === '=' 
                ? "bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-500/20" 
                : ['+', '-', '*', '/'].includes(btn)
                  ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-500 hover:bg-emerald-100"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white hover:bg-zinc-200 dark:hover:bg-zinc-700"
            )}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BasicCalculator;
