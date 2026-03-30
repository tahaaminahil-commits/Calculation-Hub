import React, { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Eye, RefreshCw, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ColorFind: React.FC = () => {
  const { updateHighScore } = useAppContext();
  const [level, setLevel] = useState(1);
  const [gridSize, setGridSize] = useState(2);
  const [colors, setColors] = useState<{ base: string; odd: string } | null>(null);
  const [oddIndex, setOddIndex] = useState(0);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'ended'>('idle');
  const [timeLeft, setTimeLeft] = useState(15);

  const generateColors = useCallback(() => {
    const h = Math.floor(Math.random() * 360);
    const s = Math.floor(Math.random() * 40) + 40; // 40-80%
    const l = Math.floor(Math.random() * 40) + 30; // 30-70%
    
    const diff = Math.max(2, 20 - level); // Difficulty increases with level
    const oddL = l + (Math.random() > 0.5 ? diff : -diff);
    
    setColors({
      base: `hsl(${h}, ${s}%, ${l}%)`,
      odd: `hsl(${h}, ${s}%, ${oddL}%)`
    });
    
    const size = Math.min(8, Math.floor(level / 2) + 2);
    setGridSize(size);
    setOddIndex(Math.floor(Math.random() * (size * size)));
  }, [level]);

  const startGame = () => {
    setLevel(1);
    setTimeLeft(15);
    setGameState('playing');
  };

  useEffect(() => {
    if (gameState === 'playing') {
      generateColors();
    }
  }, [level, gameState, generateColors]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameState === 'playing' && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0 && gameState === 'playing') {
      setGameState('ended');
      updateHighScore('colorfind', level - 1);
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft, level, updateHighScore]);

  const handleCellClick = (idx: number) => {
    if (gameState !== 'playing') return;
    if (idx === oddIndex) {
      setLevel(l => l + 1);
      setTimeLeft(t => Math.min(30, t + 2)); // Bonus time
    } else {
      setTimeLeft(t => Math.max(0, t - 3)); // Penalty
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-8 text-center">
      {gameState === 'idle' && (
        <div className="space-y-6 py-12">
          <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto">
            <Eye className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">Color Find</h2>
            <p className="text-zinc-500 dark:text-zinc-400">Find the square with a slightly different color!</p>
          </div>
          <button
            onClick={startGame}
            className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
          >
            Start Game
          </button>
        </div>
      )}

      {(gameState === 'playing' || gameState === 'ended') && (
        <div className="space-y-6">
          <div className="flex justify-between items-center px-4">
            <div className="text-left">
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Level</div>
              <div className="text-2xl font-black text-emerald-500">{level}</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Time</div>
              <div className={cn("text-2xl font-black", timeLeft < 5 ? "text-rose-500 animate-pulse" : "text-zinc-900 dark:text-white")}>
                {timeLeft}s
              </div>
            </div>
          </div>

          <div 
            className="grid gap-2 bg-zinc-50 dark:bg-zinc-800 p-4 rounded-[2.5rem] border-2 border-black/5 dark:border-white/5 aspect-square"
            style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
          >
            {Array.from({ length: gridSize * gridSize }).map((_, i) => (
              <button
                key={i}
                onClick={() => handleCellClick(i)}
                className="rounded-xl transition-transform active:scale-95"
                style={{ backgroundColor: i === oddIndex ? colors?.odd : colors?.base }}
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

export default ColorFind;
