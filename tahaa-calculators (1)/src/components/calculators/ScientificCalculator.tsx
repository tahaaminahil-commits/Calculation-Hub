import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { cn } from '../../lib/utils';

const ScientificCalculator: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const { addToHistory } = useAppContext();

  const handleInput = (val: string) => {
    setDisplay(prev => prev === '0' ? val : prev + val);
  };

  const calculate = () => {
    try {
      // Using Function constructor as a safer alternative to eval for simple math
      // In a real app, use a math library like mathjs
      const result = new Function(`return ${display.replace(/sin|cos|tan|log|sqrt|PI|E/g, m => `Math.${m}`)}`)();
      const resultStr = result.toString();
      addToHistory({
        type: 'Scientific',
        input: display,
        result: resultStr,
      });
      setDisplay(resultStr);
    } catch (e) {
      setDisplay('Error');
      setTimeout(() => setDisplay('0'), 1500);
    }
  };

  const buttons = [
    'sin', 'cos', 'tan', 'sqrt',
    'log', '(', ')', '/',
    '7', '8', '9', '*',
    '4', '5', '6', '-',
    '1', '2', '3', '+',
    '0', '.', 'PI', '='
  ];

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-black/5 dark:border-white/10 shadow-lg">
      <div className="bg-zinc-100 dark:bg-zinc-800 rounded-2xl p-6 mb-6 text-right">
        <div className="text-3xl font-bold text-zinc-900 dark:text-white truncate font-mono">{display}</div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <button
          onClick={() => setDisplay('0')}
          className="col-span-2 p-3 bg-red-50 dark:bg-red-500/10 text-red-500 rounded-xl font-bold hover:bg-red-100 transition-colors"
        >
          AC
        </button>
        <button
          onClick={() => setDisplay(prev => prev.length > 1 ? prev.slice(0, -1) : '0')}
          className="col-span-2 p-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-xl font-bold hover:bg-zinc-200"
        >
          DEL
        </button>

        {buttons.map((btn) => (
          <button
            key={btn}
            onClick={() => {
              if (btn === '=') calculate();
              else if (['sin', 'cos', 'tan', 'log', 'sqrt'].includes(btn)) handleInput(btn + '(');
              else handleInput(btn);
            }}
            className={cn(
              "p-3 rounded-xl font-bold transition-all active:scale-95 text-sm",
              btn === '=' 
                ? "bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-500/20" 
                : ['+', '-', '*', '/', 'sin', 'cos', 'tan', 'log', 'sqrt', '(', ')'].includes(btn)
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

export default ScientificCalculator;
