import React, { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Type, RefreshCw, CheckCircle2, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const WORDS = [
  'REACT', 'VITE', 'TYPESCRIPT', 'JAVASCRIPT', 'CALCULATOR',
  'ALGORITHM', 'DATABASE', 'FRONTEND', 'BACKEND', 'DEVELOPER',
  'SOFTWARE', 'COMPUTER', 'INTERNET', 'NETWORK', 'SECURITY',
  'MOBILE', 'TABLET', 'LAPTOP', 'KEYBOARD', 'MONITOR'
];

const WordScramble: React.FC = () => {
  const { updateHighScore } = useAppContext();
  const [word, setWord] = useState('');
  const [scrambled, setScrambled] = useState('');
  const [guess, setGuess] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'ended'>('idle');
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const scrambleWord = (w: string) => {
    return w.split('').sort(() => Math.random() - 0.5).join('');
  };

  const nextWord = useCallback(() => {
    const newWord = WORDS[Math.floor(Math.random() * WORDS.length)];
    setWord(newWord);
    setScrambled(scrambleWord(newWord));
    setGuess('');
    setFeedback(null);
  }, []);

  const startGame = () => {
    setScore(0);
    setTimeLeft(60);
    setGameState('playing');
    nextWord();
  };

  const checkGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (guess.toUpperCase() === word) {
      setScore(s => s + 1);
      setFeedback('correct');
      setTimeout(nextWord, 500);
    } else {
      setFeedback('wrong');
      setGuess('');
    }
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameState === 'playing' && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0 && gameState === 'playing') {
      setGameState('ended');
      updateHighScore('wordscramble', score);
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft, score, updateHighScore]);

  return (
    <div className="max-w-md mx-auto space-y-8 text-center">
      {gameState === 'idle' && (
        <div className="space-y-6 py-12">
          <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto">
            <Type className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">Word Scramble</h2>
            <p className="text-zinc-500 dark:text-zinc-400">Unscramble the letters to find the word!</p>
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

          <div className="bg-zinc-50 dark:bg-zinc-800 p-12 rounded-[3rem] border-2 border-black/5 dark:border-white/5 relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={scrambled}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.2 }}
                className="text-4xl font-black tracking-[0.2em] text-zinc-900 dark:text-white uppercase"
              >
                {scrambled}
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
                  {feedback === 'correct' ? (
                    <><CheckCircle2 className="w-4 h-4" /> Correct!</>
                  ) : (
                    <><XCircle className="w-4 h-4" /> Try Again!</>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <form onSubmit={checkGuess} className="flex gap-2">
            <input
              autoFocus
              type="text"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              placeholder="Type your guess..."
              className="flex-grow bg-zinc-50 dark:bg-zinc-800 border-2 border-black/5 dark:border-white/5 rounded-2xl px-6 py-4 focus:border-emerald-500 outline-none transition-all font-bold text-center uppercase tracking-widest"
            />
            <button
              type="submit"
              className="px-8 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
            >
              Check
            </button>
          </form>
        </div>
      )}

      {gameState === 'ended' && (
        <div className="space-y-6 py-12">
          <div className="text-6xl font-black text-zinc-900 dark:text-white">{score}</div>
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Game Over!</h2>
            <p className="text-zinc-500 dark:text-zinc-400">You unscrambled {score} words.</p>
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

export default WordScramble;
