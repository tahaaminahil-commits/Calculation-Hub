import React, { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { Hash, Sparkles, Trophy } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const NumberGuess: React.FC = () => {
  const { updateHighScore } = useAppContext();
  const [target, setTarget] = useState(0);
  const [guess, setGuess] = useState('');
  const [message, setMessage] = useState('Guess a number between 1 and 100');
  const [attempts, setAttempts] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    if (gameOver) {
      updateHighScore('numberGuess', attempts, 'min');
    }
  }, [gameOver, attempts]);

  useEffect(() => {
    reset();
  }, []);

  const reset = () => {
    setTarget(Math.floor(Math.random() * 100) + 1);
    setGuess('');
    setMessage('Guess a number between 1 and 100');
    setAttempts(0);
    setGameOver(false);
  };

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(guess);
    if (isNaN(val)) return;

    setAttempts(a => a + 1);
    if (val === target) {
      setMessage(`Correct! You guessed it in ${attempts + 1} attempts.`);
      setGameOver(true);
    } else if (val < target) {
      setMessage('Too low! Try a higher number.');
    } else {
      setMessage('Too high! Try a lower number.');
    }
    setGuess('');
  };

  return (
    <div className="w-full h-full bg-zinc-50 dark:bg-zinc-900 flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-sm bg-white dark:bg-zinc-800 p-8 rounded-[2rem] border border-black/5 dark:border-white/10 shadow-xl text-center">
        <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-emerald-600 dark:text-emerald-400">
          <Hash className="w-8 h-8" />
        </div>
        
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Number Guessing</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-8">{message}</p>

        {!gameOver ? (
          <form onSubmit={handleGuess} className="space-y-4">
            <input
              type="number"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl text-center text-2xl font-bold focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="00"
              autoFocus
            />
            <button
              type="submit"
              className="w-full py-4 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
            >
              Guess
            </button>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="p-4 bg-emerald-50 dark:bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
              <Trophy className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
              <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Victory!</div>
            </div>
            <button
              onClick={reset}
              className="w-full py-4 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all"
            >
              Play Again
            </button>
          </div>
        )}

        <div className="mt-8 flex items-center justify-center gap-2 text-xs font-bold text-zinc-400 uppercase tracking-widest">
          <Sparkles className="w-3 h-3" /> Attempts: {attempts}
        </div>
      </div>
    </div>
  );
};

export default NumberGuess;
