import React, { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '../../context/AppContext';
import { ArrowUp, ArrowDown, RefreshCw, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const HigherOrLower: React.FC = () => {
  const { updateHighScore } = useAppContext();
  const [currentNum, setCurrentNum] = useState(0);
  const [nextNum, setNextNum] = useState(0);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<'playing' | 'ended'>('playing');
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const generateNext = useCallback(() => {
    let next;
    do {
      next = Math.floor(Math.random() * 100) + 1;
    } while (next === currentNum);
    setNextNum(next);
    setFeedback(null);
  }, [currentNum]);

  const startGame = () => {
    setCurrentNum(Math.floor(Math.random() * 100) + 1);
    setScore(0);
    setGameState('playing');
    setFeedback(null);
  };

  useEffect(() => {
    if (gameState === 'playing' && currentNum !== 0) {
      generateNext();
    }
  }, [currentNum, gameState, generateNext]);

  const handleGuess = (guess: 'higher' | 'lower') => {
    const isHigher = nextNum > currentNum;
    if ((guess === 'higher' && isHigher) || (guess === 'lower' && !isHigher)) {
      setScore(s => s + 1);
      setFeedback('correct');
      setTimeout(() => {
        setCurrentNum(nextNum);
      }, 500);
    } else {
      setFeedback('wrong');
      setGameState('ended');
      updateHighScore('higherlower', score);
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-12 text-center py-8">
      <div className="flex justify-between items-center px-8">
        <div className="text-left">
          <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Score</div>
          <div className="text-3xl font-black text-emerald-500">{score}</div>
        </div>
        <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-2xl flex items-center justify-center text-zinc-400">
          <Trophy className="w-6 h-6" />
        </div>
      </div>

      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentNum}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.2, y: -20 }}
            className="w-48 h-64 bg-zinc-50 dark:bg-zinc-800 rounded-[3rem] border-4 border-emerald-500/20 flex items-center justify-center text-7xl font-black text-zinc-900 dark:text-white mx-auto shadow-2xl relative"
          >
            {currentNum}
            {feedback && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`absolute -top-4 -right-4 w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg ${
                  feedback === 'correct' ? 'bg-emerald-500' : 'bg-rose-500'
                }`}
              >
                {feedback === 'correct' ? '✓' : '✗'}
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {gameState === 'playing' ? (
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => handleGuess('higher')}
            className="group py-6 bg-emerald-500 text-white rounded-3xl font-black text-xl hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 flex flex-col items-center gap-2"
          >
            <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
            HIGHER
          </button>
          <button
            onClick={() => handleGuess('lower')}
            className="group py-6 bg-rose-500 text-white rounded-3xl font-black text-xl hover:bg-rose-600 transition-all shadow-lg shadow-rose-500/20 flex flex-col items-center gap-2"
          >
            <ArrowDown className="w-6 h-6 group-hover:translate-y-1 transition-transform" />
            LOWER
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="text-2xl font-bold text-zinc-900 dark:text-white">Game Over!</div>
          <p className="text-zinc-500 dark:text-zinc-400">The next number was {nextNum}.</p>
          <button
            onClick={startGame}
            className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-5 h-5" /> Play Again
          </button>
        </div>
      )}

      <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-widest font-bold">
        Will the next number (1-100) be higher or lower?
      </p>
    </div>
  );
};

export default HigherOrLower;
