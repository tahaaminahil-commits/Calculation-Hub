import React, { useState, useEffect, useCallback, useRef } from 'react';
import { cn } from '../../lib/utils';
import { Repeat, Trophy, Zap, AlertCircle, Play } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

const COLORS = ['emerald', 'indigo', 'amber', 'rose'] as const;
type Color = typeof COLORS[number];

const SimonSays: React.FC = () => {
  const { updateHighScore } = useAppContext();
  const [sequence, setSequence] = useState<Color[]>([]);
  const [userSequence, setUserSequence] = useState<Color[]>([]);
  const [gameState, setGameState] = useState<'idle' | 'showing' | 'playing' | 'gameOver'>('idle');
  const [activeColor, setActiveColor] = useState<Color | null>(null);
  const [score, setScore] = useState(0);
  
  const timeoutRef = useRef<any>(null);

  const playSequence = useCallback(async (seq: Color[]) => {
    setGameState('showing');
    for (let i = 0; i < seq.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 400));
      setActiveColor(seq[i]);
      // Play sound would go here
      await new Promise(resolve => setTimeout(resolve, 600));
      setActiveColor(null);
    }
    setGameState('playing');
    setUserSequence([]);
  }, []);

  const startNextRound = useCallback((currentSequence: Color[]) => {
    const nextColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    const newSequence = [...currentSequence, nextColor];
    setSequence(newSequence);
    playSequence(newSequence);
  }, [playSequence]);

  const startGame = () => {
    setScore(0);
    setSequence([]);
    setUserSequence([]);
    setGameState('showing');
    startNextRound([]);
  };

  const handleColorClick = (color: Color) => {
    if (gameState !== 'playing') return;

    setActiveColor(color);
    setTimeout(() => setActiveColor(null), 300);

    const newUserSequence = [...userSequence, color];
    setUserSequence(newUserSequence);

    // Check if correct
    const currentIndex = newUserSequence.length - 1;
    if (color !== sequence[currentIndex]) {
      setGameState('gameOver');
      updateHighScore('simonsays', score);
      return;
    }

    // Check if round complete
    if (newUserSequence.length === sequence.length) {
      setScore(s => s + 1);
      setGameState('showing'); // Prevent clicks during transition
      setTimeout(() => {
        setSequence(prev => {
          const nextColor = COLORS[Math.floor(Math.random() * COLORS.length)];
          const newSeq = [...prev, nextColor];
          playSequence(newSeq);
          return newSeq;
        });
      }, 1000);
    }
  };

  const colorClasses: Record<Color, string> = {
    emerald: "bg-emerald-500 shadow-emerald-500/20",
    indigo: "bg-indigo-500 shadow-indigo-500/20",
    amber: "bg-amber-500 shadow-amber-500/20",
    rose: "bg-rose-500 shadow-rose-500/20"
  };

  const activeClasses: Record<Color, string> = {
    emerald: "bg-emerald-400 scale-105 brightness-125 shadow-emerald-500/50",
    indigo: "bg-indigo-400 scale-105 brightness-125 shadow-indigo-500/50",
    amber: "bg-amber-400 scale-105 brightness-125 shadow-amber-500/50",
    rose: "bg-rose-400 scale-105 brightness-125 shadow-rose-500/50"
  };

  return (
    <div className="w-full h-full bg-zinc-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-500 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-500 rounded-full blur-[100px]" />
      </div>

      <div className="z-10 flex flex-col items-center">
        <div className="mb-8 text-center">
          <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.3em] mb-2">Current Score</div>
          <div className="text-6xl font-black text-white">{score}</div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          {COLORS.map((color) => (
            <motion.button
              key={color}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleColorClick(color)}
              disabled={gameState !== 'playing'}
              className={cn(
                "w-32 h-32 sm:w-40 sm:h-40 rounded-3xl transition-all duration-200 shadow-2xl border-4 border-black/20",
                colorClasses[color],
                activeColor === color && activeClasses[color],
                gameState === 'showing' && "cursor-default",
                gameState === 'playing' && "cursor-pointer hover:brightness-110"
              )}
            />
          ))}
        </div>

        <div className="mt-12">
          <AnimatePresence mode="wait">
            {gameState === 'idle' && (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                onClick={startGame}
                className="px-12 py-4 bg-white text-zinc-900 rounded-2xl font-black text-lg hover:bg-zinc-100 transition-all shadow-xl flex items-center gap-3"
              >
                <Play className="w-6 h-6 fill-current" /> START GAME
              </motion.button>
            )}

            {gameState === 'showing' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-3 text-zinc-400 font-bold uppercase tracking-widest"
              >
                <Zap className="w-5 h-5 text-amber-500 animate-pulse" /> Watch Simon...
              </motion.div>
            )}

            {gameState === 'playing' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-3 text-emerald-500 font-bold uppercase tracking-widest"
              >
                <Repeat className="w-5 h-5 animate-spin-slow" /> Your Turn!
              </motion.div>
            )}

            {gameState === 'gameOver' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="flex items-center justify-center gap-2 text-red-500 font-black text-2xl mb-4 italic uppercase">
                  <AlertCircle className="w-6 h-6" /> Wrong Pattern!
                </div>
                <button 
                  onClick={startGame}
                  className="px-12 py-4 bg-emerald-500 text-white rounded-2xl font-black text-lg hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-500/20 flex items-center gap-3 mx-auto"
                >
                  <Trophy className="w-6 h-6 text-amber-300" /> TRY AGAIN
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute bottom-6 text-[10px] font-bold text-zinc-700 uppercase tracking-widest">
        Simon Says • TAHAA Games
      </div>
    </div>
  );
};

export default SimonSays;
