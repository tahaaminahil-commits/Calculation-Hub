import React, { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '../../context/AppContext';
import { UserX, RefreshCw, CheckCircle2, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const WORDS = [
  'REACT', 'VITE', 'TYPESCRIPT', 'JAVASCRIPT', 'CALCULATOR',
  'ALGORITHM', 'DATABASE', 'FRONTEND', 'BACKEND', 'DEVELOPER',
  'SOFTWARE', 'COMPUTER', 'INTERNET', 'NETWORK', 'SECURITY'
];

const Hangman: React.FC = () => {
  const { updateHighScore } = useAppContext();
  const [word, setWord] = useState('');
  const [guessed, setGuessed] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'won' | 'lost'>('idle');
  const maxMistakes = 6;

  const startGame = useCallback(() => {
    const newWord = WORDS[Math.floor(Math.random() * WORDS.length)];
    setWord(newWord);
    setGuessed([]);
    setMistakes(0);
    setGameState('playing');
  }, []);

  const handleGuess = (letter: string) => {
    if (gameState !== 'playing' || guessed.includes(letter)) return;

    setGuessed(prev => [...prev, letter]);
    if (!word.includes(letter)) {
      setMistakes(prev => prev + 1);
    }
  };

  useEffect(() => {
    if (gameState !== 'playing') return;

    const isWon = word.split('').every(l => guessed.includes(l));
    if (isWon) {
      setGameState('won');
      updateHighScore('hangman', 1); // Win count
    } else if (mistakes >= maxMistakes) {
      setGameState('lost');
    }
  }, [guessed, mistakes, word, gameState, updateHighScore]);

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  return (
    <div className="max-w-md mx-auto space-y-8 text-center">
      {gameState === 'idle' && (
        <div className="space-y-6 py-12">
          <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto">
            <UserX className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">Hangman</h2>
            <p className="text-zinc-500 dark:text-zinc-400">Guess the word before the man is hanged!</p>
          </div>
          <button
            onClick={startGame}
            className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
          >
            Start Game
          </button>
        </div>
      )}

      {(gameState === 'playing' || gameState === 'won' || gameState === 'lost') && (
        <div className="space-y-8">
          <div className="flex justify-between items-center px-4">
            <div className="text-left">
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Mistakes</div>
              <div className="text-2xl font-black text-rose-500">{mistakes}/{maxMistakes}</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Status</div>
              <div className={cn(
                "text-2xl font-black",
                gameState === 'won' ? "text-emerald-500" : gameState === 'lost' ? "text-rose-500" : "text-zinc-900 dark:text-white"
              )}>
                {gameState === 'won' ? 'Won!' : gameState === 'lost' ? 'Lost!' : 'Playing'}
              </div>
            </div>
          </div>

          <div className="bg-zinc-50 dark:bg-zinc-800 p-12 rounded-[3rem] border-2 border-black/5 dark:border-white/5 relative flex flex-col items-center justify-center min-h-[200px]">
            <div className="flex gap-2 flex-wrap justify-center mb-8">
              {word.split('').map((letter, i) => (
                <div key={i} className="w-8 h-12 border-b-4 border-zinc-300 dark:border-zinc-700 flex items-center justify-center text-3xl font-black text-zinc-900 dark:text-white uppercase">
                  {guessed.includes(letter) || gameState === 'lost' ? letter : ''}
                </div>
              ))}
            </div>

            {gameState === 'lost' && (
              <div className="text-xs font-bold text-rose-500 uppercase tracking-widest">
                The word was: <span className="text-sm">{word}</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-7 sm:grid-cols-9 gap-2">
            {alphabet.map((letter) => (
              <button
                key={letter}
                disabled={guessed.includes(letter) || gameState !== 'playing'}
                onClick={() => handleGuess(letter)}
                className={cn(
                  "p-2 rounded-lg font-bold text-sm transition-all",
                  guessed.includes(letter)
                    ? word.includes(letter) ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                )}
              >
                {letter}
              </button>
            ))}
          </div>

          {(gameState === 'won' || gameState === 'lost') && (
            <button
              onClick={startGame}
              className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-5 h-5" /> Play Again
            </button>
          )}
        </div>
      )}
    </div>
  );
};

const cn = (...classes: (string | boolean | undefined)[]) => classes.filter(Boolean).join(' ');

export default Hangman;
