import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Hand, RefreshCw, Trophy, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CHOICES = [
  { id: 'rock', name: 'Rock', icon: '✊' },
  { id: 'paper', name: 'Paper', icon: '✋' },
  { id: 'scissors', name: 'Scissors', icon: '✌️' },
];

const RockPaperScissors: React.FC = () => {
  const { updateHighScore } = useAppContext();
  const [userChoice, setUserChoice] = useState<string | null>(null);
  const [aiChoice, setAiChoice] = useState<string | null>(null);
  const [result, setResult] = useState<'win' | 'lose' | 'draw' | null>(null);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<'playing' | 'ended'>('playing');

  const handleChoice = (choiceId: string) => {
    const aiIdx = Math.floor(Math.random() * CHOICES.length);
    const ai = CHOICES[aiIdx].id;
    
    setUserChoice(choiceId);
    setAiChoice(ai);

    if (choiceId === ai) {
      setResult('draw');
    } else if (
      (choiceId === 'rock' && ai === 'scissors') ||
      (choiceId === 'paper' && ai === 'rock') ||
      (choiceId === 'scissors' && ai === 'paper')
    ) {
      setResult('win');
      setScore(s => s + 1);
      updateHighScore('rps', score + 1);
    } else {
      setResult('lose');
    }
  };

  const reset = () => {
    setUserChoice(null);
    setAiChoice(null);
    setResult(null);
  };

  return (
    <div className="max-w-md mx-auto space-y-12 text-center py-8">
      <div className="flex justify-between items-center px-8">
        <div className="text-left">
          <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Wins</div>
          <div className="text-3xl font-black text-emerald-500">{score}</div>
        </div>
        <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-2xl flex items-center justify-center text-zinc-400">
          <Trophy className="w-6 h-6" />
        </div>
      </div>

      <div className="flex justify-between items-center px-4">
        <div className="space-y-4 flex-1">
          <div className="w-24 h-24 bg-zinc-50 dark:bg-zinc-800 rounded-[2rem] border-2 border-black/5 dark:border-white/5 flex items-center justify-center text-5xl mx-auto shadow-xl">
            {userChoice ? CHOICES.find(c => c.id === userChoice)?.icon : <User className="w-10 h-10 text-zinc-300" />}
          </div>
          <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest">You</div>
        </div>

        <div className="text-2xl font-black text-zinc-300 italic">VS</div>

        <div className="space-y-4 flex-1">
          <div className="w-24 h-24 bg-zinc-50 dark:bg-zinc-800 rounded-[2rem] border-2 border-black/5 dark:border-white/5 flex items-center justify-center text-5xl mx-auto shadow-xl">
            {aiChoice ? CHOICES.find(c => c.id === aiChoice)?.icon : <Hand className="w-10 h-10 text-zinc-300" />}
          </div>
          <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest">AI</div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {result ? (
          <motion.div
            key={result}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4"
          >
            <div className={cn(
              "text-4xl font-black uppercase tracking-widest",
              result === 'win' ? "text-emerald-500" : result === 'lose' ? "text-rose-500" : "text-zinc-400"
            )}>
              {result === 'win' ? 'You Win!' : result === 'lose' ? 'AI Wins!' : 'Draw!'}
            </div>
            <button
              onClick={reset}
              className="px-8 py-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 rounded-xl font-bold hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all flex items-center gap-2 mx-auto"
            >
              <RefreshCw className="w-4 h-4" /> Play Next Round
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            {CHOICES.map((choice) => (
              <button
                key={choice.id}
                onClick={() => handleChoice(choice.id)}
                className="group p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-black/5 dark:border-white/10 hover:border-emerald-500/50 hover:shadow-xl transition-all"
              >
                <div className="text-4xl mb-2 group-hover:scale-125 transition-transform">{choice.icon}</div>
                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{choice.name}</div>
              </button>
            ))}
          </div>
        )}
      </AnimatePresence>

      <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xs mx-auto">
        Rock beats Scissors, Scissors beats Paper, and Paper beats Rock.
      </p>
    </div>
  );
};

const cn = (...classes: (string | boolean | undefined)[]) => classes.filter(Boolean).join(' ');

export default RockPaperScissors;
