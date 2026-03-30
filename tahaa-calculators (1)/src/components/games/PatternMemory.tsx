import React, { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Grid, RefreshCw, CheckCircle2, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PatternMemory: React.FC = () => {
  const { updateHighScore } = useAppContext();
  const [pattern, setPattern] = useState<number[]>([]);
  const [userInput, setUserInput] = useState<number[]>([]);
  const [level, setLevel] = useState(1);
  const [gameState, setGameState] = useState<'idle' | 'showing' | 'playing' | 'ended'>('idle');
  const [activeCell, setActiveCell] = useState<number | null>(null);

  const startLevel = useCallback((lvl: number) => {
    const newPattern = Array.from({ length: lvl + 2 }, () => Math.floor(Math.random() * 9));
    setPattern(newPattern);
    setUserInput([]);
    setGameState('showing');
    
    let i = 0;
    const interval = setInterval(() => {
      setActiveCell(newPattern[i]);
      setTimeout(() => setActiveCell(null), 400);
      i++;
      if (i >= newPattern.length) {
        clearInterval(interval);
        setTimeout(() => setGameState('playing'), 500);
      }
    }, 800);
  }, []);

  const startGame = () => {
    setLevel(1);
    setGameState('idle');
    startLevel(1);
  };

  const handleCellClick = (idx: number) => {
    if (gameState !== 'playing') return;

    const newUserInput = [...userInput, idx];
    setUserInput(newUserInput);

    if (idx !== pattern[userInput.length]) {
      setGameState('ended');
      updateHighScore('patternmemory', level - 1);
      return;
    }

    if (newUserInput.length === pattern.length) {
      setLevel(l => l + 1);
      setTimeout(() => startLevel(level + 1), 1000);
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-8 text-center">
      {gameState === 'idle' && (
        <div className="space-y-6 py-12">
          <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto">
            <Grid className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">Pattern Memory</h2>
            <p className="text-zinc-500 dark:text-zinc-400">Remember the pattern and repeat it correctly!</p>
          </div>
          <button
            onClick={startGame}
            className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
          >
            Start Game
          </button>
        </div>
      )}

      {(gameState === 'showing' || gameState === 'playing' || gameState === 'ended') && (
        <div className="space-y-8">
          <div className="flex justify-between items-center px-4">
            <div className="text-left">
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Level</div>
              <div className="text-2xl font-black text-emerald-500">{level}</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Status</div>
              <div className="text-2xl font-black text-zinc-900 dark:text-white">
                {gameState === 'showing' ? 'Watch...' : gameState === 'playing' ? 'Your Turn!' : 'Game Over!'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 bg-zinc-50 dark:bg-zinc-800 p-8 rounded-[3rem] border-2 border-black/5 dark:border-white/5 relative overflow-hidden">
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.button
                key={i}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCellClick(i)}
                className={cn(
                  "aspect-square rounded-2xl transition-all duration-300",
                  activeCell === i ? "bg-emerald-500 shadow-lg shadow-emerald-500/40 scale-105" : "bg-white dark:bg-zinc-700 border border-black/5 dark:border-white/5"
                )}
              />
            ))}
          </div>

          {gameState === 'ended' && (
            <div className="space-y-6 py-12">
              <div className="text-6xl font-black text-zinc-900 dark:text-white">{level - 1}</div>
              <div>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Game Over!</h2>
                <p className="text-zinc-500 dark:text-zinc-400">You reached level {level}.</p>
              </div>
              <button
                onClick={startGame}
                className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-5 h-5" /> Play Again
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const cn = (...classes: (string | boolean | undefined)[]) => classes.filter(Boolean).join(' ');

export default PatternMemory;
