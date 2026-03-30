import React, { useState, useEffect, useCallback, useRef } from 'react';
import { cn } from '../../lib/utils';
import { Calculator, Trophy, Timer, AlertCircle, Play, Check, X } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

interface Problem {
  question: string;
  answer: number;
  options: number[];
}

const MathQuiz: React.FC = () => {
  const { updateHighScore } = useAppContext();
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [currentProblem, setCurrentProblem] = useState<Problem | null>(null);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameOver'>('idle');
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  
  const timerRef = useRef<any>(null);

  const generateProblem = useCallback((): Problem => {
    const ops = ['+', '-', '*'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a, b, question, answer;

    if (op === '*') {
      a = Math.floor(Math.random() * 12) + 1;
      b = Math.floor(Math.random() * 12) + 1;
    } else {
      a = Math.floor(Math.random() * 50) + 1;
      b = Math.floor(Math.random() * 50) + 1;
    }

    question = `${a} ${op} ${b}`;
    answer = op === '+' ? a + b : op === '-' ? a - b : a * b;

    const options = [answer];
    while (options.length < 4) {
      const offset = Math.floor(Math.random() * 10) - 5;
      const fake = answer + (offset === 0 ? 7 : offset);
      if (!options.includes(fake)) options.push(fake);
    }

    return {
      question,
      answer,
      options: options.sort(() => Math.random() - 0.5)
    };
  }, []);

  const startGame = () => {
    setScore(0);
    setTimeLeft(60);
    setGameState('playing');
    setCurrentProblem(generateProblem());
  };

  useEffect(() => {
    if (gameState === 'playing') {
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            clearInterval(timerRef.current);
            setGameState('gameOver');
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [gameState]);

  useEffect(() => {
    if (gameState === 'gameOver') {
      updateHighScore('mathquiz', score);
    }
  }, [gameState, score, updateHighScore]);

  const handleAnswer = (option: number) => {
    if (gameState !== 'playing' || feedback) return;

    if (option === currentProblem?.answer) {
      setScore(s => s + 1);
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }

    setTimeout(() => {
      setFeedback(null);
      setCurrentProblem(generateProblem());
    }, 500);
  };

  return (
    <div className="w-full h-full bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-emerald-500 rounded-full blur-[100px]" />
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-indigo-500 rounded-full blur-[100px]" />
      </div>

      <div className="z-10 w-full max-w-md">
        <div className="flex justify-between items-center mb-12 px-4">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Score</span>
            <span className="text-4xl font-black text-zinc-900 dark:text-white">{score}</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Time Left</span>
            <span className={cn("text-4xl font-black", timeLeft <= 10 ? "text-red-500 animate-pulse" : "text-emerald-500")}>
              {timeLeft}s
            </span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {gameState === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center"
            >
              <Calculator className="w-20 h-20 mx-auto mb-8 text-emerald-500" />
              <h2 className="text-4xl font-black mb-4 italic text-zinc-900 dark:text-white">MATH QUIZ</h2>
              <p className="text-zinc-500 dark:text-zinc-400 mb-8">Solve as many as you can in 60 seconds!</p>
              <button 
                onClick={startGame}
                className="px-12 py-4 bg-emerald-500 text-white rounded-2xl font-black text-lg hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-500/20 flex items-center gap-3 mx-auto"
              >
                <Play className="w-6 h-6 fill-current" /> START QUIZ
              </button>
            </motion.div>
          )}

          {gameState === 'playing' && currentProblem && (
            <motion.div
              key="playing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="bg-white dark:bg-zinc-900 p-12 rounded-[2.5rem] border border-black/5 dark:border-white/10 shadow-2xl text-center relative overflow-hidden">
                <div className="text-6xl font-black text-zinc-900 dark:text-white mb-2">
                  {currentProblem.question}
                </div>
                <div className="text-sm font-bold text-zinc-400 uppercase tracking-widest">What is the result?</div>
                
                <AnimatePresence>
                  {feedback && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.5 }}
                      className={cn(
                        "absolute inset-0 flex items-center justify-center z-20",
                        feedback === 'correct' ? "bg-emerald-500/20" : "bg-red-500/20"
                      )}
                    >
                      {feedback === 'correct' ? (
                        <Check className="w-32 h-32 text-emerald-500" />
                      ) : (
                        <X className="w-32 h-32 text-red-500" />
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {currentProblem.options.map((option, i) => (
                  <button
                    key={i}
                    onClick={() => handleAnswer(option)}
                    className="p-6 bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/10 rounded-3xl text-2xl font-black text-zinc-900 dark:text-white hover:border-emerald-500 hover:text-emerald-500 transition-all active:scale-95 shadow-lg"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {gameState === 'gameOver' && (
            <motion.div
              key="gameOver"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <Trophy className="w-20 h-20 mx-auto mb-6 text-amber-500" />
              <h2 className="text-4xl font-black mb-2 text-zinc-900 dark:text-white uppercase italic">Quiz Over!</h2>
              <div className="text-6xl font-black text-emerald-500 mb-8">{score}</div>
              <p className="text-zinc-500 dark:text-zinc-400 mb-8">Correct Answers</p>
              <button 
                onClick={startGame}
                className="px-12 py-4 bg-emerald-500 text-white rounded-2xl font-black text-lg hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-500/20 flex items-center gap-3 mx-auto"
              >
                <Play className="w-6 h-6 fill-current" /> PLAY AGAIN
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="absolute bottom-6 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
        Math Quiz • TAHAA Games
      </div>
    </div>
  );
};

export default MathQuiz;
