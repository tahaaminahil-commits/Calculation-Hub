import React, { useState, useEffect, useCallback, useRef } from 'react';
import { cn } from '../../lib/utils';
import { Hammer, Trophy, Timer, AlertCircle } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

const WhackAMole: React.FC = () => {
  const { updateHighScore } = useAppContext();
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [activeMole, setActiveMole] = useState<number | null>(null);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameOver'>('idle');
  const timerRef = useRef<any>(null);
  const moleTimerRef = useRef<any>(null);

  const gameStateRef = useRef(gameState);
  const scoreRef = useRef(score);

  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  const timeLeftRef = useRef(timeLeft);
  useEffect(() => {
    timeLeftRef.current = timeLeft;
  }, [timeLeft]);

  const spawnMole = useCallback(() => {
    if (gameStateRef.current !== 'playing') return;
    
    const nextMole = Math.floor(Math.random() * 9);
    setActiveMole(nextMole);
    
    // Speed up as time goes on
    const delay = Math.max(400, 1000 - (30 - timeLeftRef.current) * 20);
    moleTimerRef.current = setTimeout(() => {
      setActiveMole(null);
      if (gameStateRef.current === 'playing') {
        moleTimerRef.current = setTimeout(() => spawnMole(), 100);
      }
    }, delay);
  }, []); // Remove gameState dependency, use ref instead

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setGameState('playing');
  };

  useEffect(() => {
    if (gameState === 'playing') {
      spawnMole();
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => {
      clearInterval(timerRef.current);
      clearTimeout(moleTimerRef.current);
    };
  }, [gameState, spawnMole]);

  useEffect(() => {
    if (timeLeft === 0 && gameState === 'playing') {
      clearInterval(timerRef.current);
      clearTimeout(moleTimerRef.current);
      setGameState('gameOver');
    }
  }, [timeLeft, gameState]);

  useEffect(() => {
    if (gameState === 'gameOver') {
      updateHighScore('whackamole', score);
    }
  }, [gameState, score, updateHighScore]);

  const handleWhack = (index: number) => {
    if (gameState !== 'playing') return;
    if (index === activeMole) {
      setScore(s => s + 1);
      setActiveMole(null);
      clearTimeout(moleTimerRef.current);
      spawnMole();
    }
  };

  return (
    <div className="w-full h-full bg-zinc-900 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-emerald-500 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-indigo-500 rounded-full blur-3xl" />
      </div>

      <div className="z-10 w-full max-w-md">
        <div className="flex justify-between items-center mb-8 px-4">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Score</span>
            <span className="text-3xl font-black text-white">{score}</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Time Left</span>
            <span className={cn("text-3xl font-black", timeLeft <= 5 ? "text-red-500 animate-pulse" : "text-emerald-500")}>
              {timeLeft}s
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {Array.from({ length: 9 }).map((_, i) => (
            <div 
              key={i} 
              className="aspect-square bg-zinc-800 rounded-3xl border-4 border-zinc-700 relative overflow-hidden shadow-inner"
            >
              <AnimatePresence>
                {activeMole === i && (
                  <motion.button
                    initial={{ y: 100 }}
                    animate={{ y: 0 }}
                    exit={{ y: 100 }}
                    onClick={() => handleWhack(i)}
                    className="absolute inset-0 flex items-center justify-center bg-amber-600 hover:bg-amber-500 transition-colors cursor-pointer"
                  >
                    <div className="relative">
                      <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center border-4 border-amber-800">
                        <div className="flex gap-2">
                          <div className="w-2 h-2 bg-white rounded-full" />
                          <div className="w-2 h-2 bg-white rounded-full" />
                        </div>
                      </div>
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-amber-800 rounded-full" />
                    </div>
                  </motion.button>
                )}
              </AnimatePresence>
              {/* Hole shadow */}
              <div className="absolute bottom-0 left-0 right-0 h-4 bg-black/40 blur-sm rounded-full mx-4 mb-2" />
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          {gameState === 'idle' && (
            <button 
              onClick={startGame}
              className="px-12 py-4 bg-emerald-500 text-white rounded-2xl font-black text-lg hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-500/20 flex items-center gap-3"
            >
              <Hammer className="w-6 h-6" /> START GAME
            </button>
          )}
          {gameState === 'gameOver' && (
            <div className="text-center">
              <h3 className="text-2xl font-black text-red-500 mb-4 uppercase italic">Time's Up!</h3>
              <button 
                onClick={startGame}
                className="px-12 py-4 bg-white text-zinc-900 rounded-2xl font-black text-lg hover:bg-zinc-100 transition-all shadow-xl flex items-center gap-3"
              >
                <Trophy className="w-6 h-6 text-amber-500" /> PLAY AGAIN
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-4 text-[10px] font-bold text-zinc-600 uppercase tracking-widest">
        Whack-a-Mole • TAHAA Games
      </div>
    </div>
  );
};

export default WhackAMole;
