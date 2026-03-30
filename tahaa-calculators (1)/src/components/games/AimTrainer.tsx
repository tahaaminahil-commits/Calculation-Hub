import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Target, RefreshCw, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const AimTrainer: React.FC = () => {
  const { updateHighScore } = useAppContext();
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'ended'>('idle');
  const [target, setTarget] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);

  const moveTarget = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.random() * 80 + 10; // 10% to 90%
    const y = Math.random() * 80 + 10; // 10% to 90%
    setTarget({ x, y });
  }, []);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setGameState('playing');
    moveTarget();
  };

  const handleTargetClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setScore(s => s + 1);
    moveTarget();
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameState === 'playing' && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0 && gameState === 'playing') {
      setGameState('ended');
      updateHighScore('aimtrainer', score);
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft, score, updateHighScore]);

  return (
    <div className="max-w-2xl mx-auto space-y-8 text-center">
      {gameState === 'idle' && (
        <div className="space-y-6 py-12">
          <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto">
            <Target className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">Aim Trainer</h2>
            <p className="text-zinc-500 dark:text-zinc-400">Click as many targets as you can in 30 seconds!</p>
          </div>
          <button
            onClick={startGame}
            className="px-12 py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
          >
            Start Training
          </button>
        </div>
      )}

      {gameState === 'playing' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center px-4">
            <div className="text-left">
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Hits</div>
              <div className="text-2xl font-black text-emerald-500">{score}</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Time</div>
              <div className="text-2xl font-black text-zinc-900 dark:text-white">{timeLeft}s</div>
            </div>
          </div>

          <div 
            ref={containerRef}
            className="relative w-full aspect-video bg-zinc-50 dark:bg-zinc-800 rounded-[3rem] border-2 border-black/5 dark:border-white/5 overflow-hidden cursor-crosshair"
            onClick={() => setScore(s => Math.max(0, s - 1))}
          >
            <AnimatePresence mode="popLayout">
              <motion.button
                key={`${target.x}-${target.y}`}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.5, opacity: 0 }}
                onClick={handleTargetClick}
                className="absolute w-12 h-12 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/40 flex items-center justify-center border-4 border-white dark:border-zinc-900"
                style={{ left: `${target.x}%`, top: `${target.y}%`, transform: 'translate(-50%, -50%)' }}
              >
                <div className="w-2 h-2 bg-white rounded-full" />
              </motion.button>
            </AnimatePresence>
          </div>
        </div>
      )}

      {gameState === 'ended' && (
        <div className="space-y-6 py-12">
          <div className="text-6xl font-black text-zinc-900 dark:text-white">{score}</div>
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Training Complete!</h2>
            <p className="text-zinc-500 dark:text-zinc-400">You hit {score} targets.</p>
          </div>
          <button
            onClick={startGame}
            className="px-12 py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 mx-auto"
          >
            <RefreshCw className="w-5 h-5" /> Try Again
          </button>
        </div>
      )}
    </div>
  );
};

export default AimTrainer;
