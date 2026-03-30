import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Keyboard, RefreshCw, Timer, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TEXTS = [
  "The quick brown fox jumps over the lazy dog.",
  "React is a JavaScript library for building user interfaces.",
  "Programming is the art of telling another human what one wants the computer to do.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "The only way to do great work is to love what you do.",
  "Innovation distinguishes between a leader and a follower.",
  "Stay hungry, stay foolish.",
  "Life is what happens when you're busy making other plans.",
  "The future belongs to those who believe in the beauty of their dreams.",
  "Be the change that you wish to see in the world."
];

const TypingTest: React.FC = () => {
  const { updateHighScore } = useAppContext();
  const [targetText, setTargetText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'ended'>('idle');
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const startGame = useCallback(() => {
    const text = TEXTS[Math.floor(Math.random() * TEXTS.length)];
    setTargetText(text);
    setUserInput('');
    setStartTime(null);
    setWpm(0);
    setAccuracy(100);
    setTimeLeft(60);
    setGameState('playing');
    setTimeout(() => inputRef.current?.focus(), 100);
  }, []);

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    if (!startTime) setStartTime(Date.now());
    setUserInput(val);

    // Calculate accuracy
    let correct = 0;
    for (let i = 0; i < val.length; i++) {
      if (val[i] === targetText[i]) correct++;
    }
    setAccuracy(val.length > 0 ? Math.round((correct / val.length) * 100) : 100);

    // Check if finished
    if (val === targetText) {
      finishGame();
    }
  };

  const finishGame = useCallback(() => {
    if (!startTime) return;
    const timeElapsed = (Date.now() - startTime) / 1000 / 60; // in minutes
    const words = targetText.split(' ').length;
    const finalWpm = Math.round(words / timeElapsed);
    setWpm(finalWpm);
    setGameState('ended');
    updateHighScore('typingtest', finalWpm);
  }, [startTime, targetText, updateHighScore]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameState === 'playing' && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0 && gameState === 'playing') {
      finishGame();
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft, finishGame]);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {gameState === 'idle' && (
        <div className="text-center space-y-6 py-12">
          <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto">
            <Keyboard className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">Typing Test</h2>
            <p className="text-zinc-500 dark:text-zinc-400">Test your typing speed and accuracy.</p>
          </div>
          <button
            onClick={startGame}
            className="px-12 py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
          >
            Start Test
          </button>
        </div>
      )}

      {gameState === 'playing' && (
        <div className="space-y-8">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-zinc-50 dark:bg-zinc-800 p-4 rounded-2xl border border-black/5 dark:border-white/5 text-center">
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Time</div>
              <div className="text-xl font-black text-zinc-900 dark:text-white">{timeLeft}s</div>
            </div>
            <div className="bg-zinc-50 dark:bg-zinc-800 p-4 rounded-2xl border border-black/5 dark:border-white/5 text-center">
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Accuracy</div>
              <div className="text-xl font-black text-emerald-500">{accuracy}%</div>
            </div>
            <div className="bg-zinc-50 dark:bg-zinc-800 p-4 rounded-2xl border border-black/5 dark:border-white/5 text-center">
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">WPM</div>
              <div className="text-xl font-black text-indigo-500">{wpm}</div>
            </div>
          </div>

          <div className="bg-zinc-50 dark:bg-zinc-800 p-8 rounded-3xl border-2 border-black/5 dark:border-white/5 relative">
            <div className="text-xl font-mono leading-relaxed text-zinc-400 select-none">
              {targetText.split('').map((char, i) => {
                let color = 'text-zinc-400';
                if (i < userInput.length) {
                  color = userInput[i] === char ? 'text-emerald-500' : 'text-rose-500 bg-rose-500/10';
                }
                return <span key={i} className={color}>{char}</span>;
              })}
            </div>
            <textarea
              ref={inputRef}
              value={userInput}
              onChange={handleInput}
              className="absolute inset-0 w-full h-full opacity-0 cursor-default resize-none"
              spellCheck={false}
            />
          </div>

          <p className="text-center text-xs text-zinc-500 uppercase tracking-widest font-bold">
            Start typing to begin the test
          </p>
        </div>
      )}

      {gameState === 'ended' && (
        <div className="text-center space-y-8 py-12">
          <div className="grid grid-cols-2 gap-8 max-w-sm mx-auto">
            <div className="space-y-1">
              <div className="text-6xl font-black text-emerald-500">{wpm}</div>
              <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest">WPM</div>
            </div>
            <div className="space-y-1">
              <div className="text-6xl font-black text-indigo-500">{accuracy}%</div>
              <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Accuracy</div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Great Job!</h2>
            <p className="text-zinc-500 dark:text-zinc-400">You type like a pro.</p>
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

export default TypingTest;
