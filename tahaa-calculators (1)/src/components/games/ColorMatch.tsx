import React, { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Palette, RefreshCw, CheckCircle2, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const COLORS = [
  { name: 'Red', hex: '#ef4444' },
  { name: 'Blue', hex: '#3b82f6' },
  { name: 'Green', hex: '#22c55e' },
  { name: 'Yellow', hex: '#eab308' },
  { name: 'Purple', hex: '#a855f7' },
  { name: 'Orange', hex: '#f97316' },
  { name: 'Pink', hex: '#ec4899' },
];

const ColorMatch: React.FC = () => {
  const { updateHighScore } = useAppContext();
  const [targetName, setTargetName] = useState('');
  const [displayColor, setDisplayColor] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'ended'>('idle');
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const nextRound = useCallback(() => {
    const nameColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    const hexColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    setTargetName(nameColor.name);
    setDisplayColor(hexColor.hex);
    setFeedback(null);
  }, []);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setGameState('playing');
    nextRound();
  };

  const handleChoice = (match: boolean) => {
    const isMatch = COLORS.find(c => c.name === targetName)?.hex === displayColor;
    if (match === isMatch) {
      setScore(s => s + 1);
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }
    setTimeout(nextRound, 300);
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameState === 'playing' && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0 && gameState === 'playing') {
      setGameState('ended');
      updateHighScore('colormatch', score);
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft, score, updateHighScore]);

  return (
    <div className="max-w-md mx-auto space-y-8 text-center">
      {gameState === 'idle' && (
        <div className="space-y-6 py-12">
          <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto">
            <Palette className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">Color Match</h2>
            <p className="text-zinc-500 dark:text-zinc-400">Does the color name match the text color?</p>
          </div>
          <button
            onClick={startGame}
            className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
          >
            Start Game
          </button>
        </div>
      )}

      {gameState === 'playing' && (
        <div className="space-y-8">
          <div className="flex justify-between items-center px-4">
            <div className="text-left">
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Score</div>
              <div className="text-2xl font-black text-emerald-500">{score}</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Time</div>
              <div className="text-2xl font-black text-zinc-900 dark:text-white">{timeLeft}s</div>
            </div>
          </div>

          <div className="bg-zinc-50 dark:bg-zinc-800 p-16 rounded-[3rem] border-2 border-black/5 dark:border-white/5 relative overflow-hidden flex items-center justify-center min-h-[200px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${targetName}-${displayColor}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.2 }}
                className="text-6xl font-black uppercase tracking-widest"
                style={{ color: displayColor }}
              >
                {targetName}
              </motion.div>
            </AnimatePresence>

            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 font-bold uppercase tracking-widest text-xs ${
                    feedback === 'correct' ? 'text-emerald-500' : 'text-rose-500'
                  }`}
                >
                  {feedback === 'correct' ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  {feedback === 'correct' ? 'Correct!' : 'Wrong!'}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => handleChoice(true)}
              className="py-6 bg-emerald-500 text-white rounded-3xl font-black text-xl hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 uppercase tracking-widest"
            >
              Match
            </button>
            <button
              onClick={() => handleChoice(false)}
              className="py-6 bg-rose-500 text-white rounded-3xl font-black text-xl hover:bg-rose-600 transition-all shadow-lg shadow-rose-500/20 uppercase tracking-widest"
            >
              No Match
            </button>
          </div>
        </div>
      )}

      {gameState === 'ended' && (
        <div className="space-y-6 py-12">
          <div className="text-6xl font-black text-zinc-900 dark:text-white">{score}</div>
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Game Over!</h2>
            <p className="text-zinc-500 dark:text-zinc-400">You got {score} matches correctly.</p>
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
  );
};

export default ColorMatch;
