import React, { useState, useEffect, useRef } from 'react';
import { cn } from '../../lib/utils';
import { Zap, Timer, Trophy, AlertCircle } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const ReactionTest: React.FC = () => {
  const { updateHighScore } = useAppContext();
  const [state, setState] = useState<'idle' | 'waiting' | 'ready' | 'result' | 'early'>('idle');
  const [startTime, setStartTime] = useState(0);
  const [reactionTime, setReactionTime] = useState(0);
  const timerRef = useRef<any>(null);

  const startTest = () => {
    setState('waiting');
    const delay = Math.floor(Math.random() * 3000) + 2000; // 2-5 seconds
    timerRef.current = setTimeout(() => {
      setState('ready');
      setStartTime(Date.now());
    }, delay);
  };

  const handleClick = () => {
    if (state === 'waiting') {
      clearTimeout(timerRef.current);
      setState('early');
    } else if (state === 'ready') {
      const time = Date.now() - startTime;
      setReactionTime(time);
      setState('result');
      updateHighScore('reaction', time, 'min');
    } else if (state === 'idle' || state === 'result' || state === 'early') {
      startTest();
    }
  };

  return (
    <div 
      onClick={handleClick}
      className={cn(
        "w-full h-full flex flex-col items-center justify-center cursor-pointer transition-colors duration-200 select-none",
        state === 'idle' && "bg-zinc-900",
        state === 'waiting' && "bg-red-500",
        state === 'ready' && "bg-emerald-500",
        state === 'result' && "bg-zinc-900",
        state === 'early' && "bg-amber-500"
      )}
    >
      <div className="text-center text-white p-8">
        {state === 'idle' && (
          <>
            <Zap className="w-16 h-16 mx-auto mb-6 text-emerald-500 animate-pulse" />
            <h2 className="text-4xl font-black mb-4 italic">REACTION TEST</h2>
            <p className="text-xl opacity-60">Click anywhere to start</p>
          </>
        )}

        {state === 'waiting' && (
          <>
            <Timer className="w-16 h-16 mx-auto mb-6 animate-spin" />
            <h2 className="text-4xl font-black mb-4">WAIT FOR GREEN...</h2>
          </>
        )}

        {state === 'ready' && (
          <>
            <Zap className="w-24 h-24 mx-auto mb-6 fill-white" />
            <h2 className="text-6xl font-black">CLICK NOW!</h2>
          </>
        )}

        {state === 'result' && (
          <>
            <Trophy className="w-16 h-16 mx-auto mb-6 text-amber-500" />
            <h2 className="text-6xl font-black mb-4">{reactionTime}ms</h2>
            <p className="text-xl opacity-60 mb-8">Click to try again</p>
          </>
        )}

        {state === 'early' && (
          <>
            <AlertCircle className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-4xl font-black mb-4">TOO EARLY!</h2>
            <p className="text-xl opacity-60">Click to restart</p>
          </>
        )}
      </div>

      <div className="absolute bottom-8 left-0 right-0 text-center">
        <p className="text-white/20 text-xs font-bold uppercase tracking-[0.2em]">
          Reflexes Training • TAHAA Games
        </p>
      </div>
    </div>
  );
};

export default ReactionTest;
