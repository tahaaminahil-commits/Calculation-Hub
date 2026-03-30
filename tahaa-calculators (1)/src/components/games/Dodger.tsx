import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Shield, RefreshCw, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const DodgeTheBlocks: React.FC = () => {
  const { updateHighScore } = useAppContext();
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'ended'>('idle');
  const [playerPosition, setPlayerPosition] = useState(50);
  const [blocks, setBlocks] = useState<{ id: number; x: number; y: number }[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const gameLoopRef = useRef<number | null>(null);
  const nextBlockId = useRef(0);

  const startGame = () => {
    setScore(0);
    setGameState('playing');
    setPlayerPosition(50);
    setBlocks([]);
    nextBlockId.current = 0;
  };

  const movePlayer = (e: React.MouseEvent | React.TouchEvent) => {
    if (gameState !== 'playing' || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPlayerPosition(Math.max(5, Math.min(95, x)));
  };

  const updateGame = useCallback(() => {
    if (gameState !== 'playing') return;

    setBlocks(prev => {
      const newBlocks = prev
        .map(b => ({ ...b, y: b.y + 2 }))
        .filter(b => b.y < 110);

      // Add new block
      if (Math.random() < 0.05) {
        newBlocks.push({
          id: nextBlockId.current++,
          x: Math.random() * 90 + 5,
          y: -10
        });
      }

      // Check collision
      const collision = newBlocks.some(b => 
        b.y > 85 && b.y < 95 && Math.abs(b.x - playerPosition) < 10
      );

      if (collision) {
        setGameState('ended');
        updateHighScore('dodger', score);
        return prev;
      }

      return newBlocks;
    });

    setScore(s => s + 1);
    gameLoopRef.current = requestAnimationFrame(updateGame);
  }, [gameState, playerPosition, score, updateHighScore]);

  useEffect(() => {
    if (gameState === 'playing') {
      gameLoopRef.current = requestAnimationFrame(updateGame);
    } else if (gameLoopRef.current) {
      cancelAnimationFrame(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [gameState, updateGame]);

  return (
    <div className="max-w-md mx-auto space-y-8 text-center">
      {gameState === 'idle' && (
        <div className="space-y-6 py-12">
          <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto">
            <Shield className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">Dodge the Blocks</h2>
            <p className="text-zinc-500 dark:text-zinc-400">Move your player to avoid falling blocks!</p>
          </div>
          <button
            onClick={startGame}
            className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
          >
            Start Game
          </button>
        </div>
      )}

      {(gameState === 'playing' || gameState === 'ended') && (
        <div className="space-y-6">
          <div className="flex justify-between items-center px-4">
            <div className="text-left">
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Score</div>
              <div className="text-2xl font-black text-emerald-500">{Math.floor(score / 10)}</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Status</div>
              <div className="text-2xl font-black text-zinc-900 dark:text-white">
                {gameState === 'playing' ? 'Dodging!' : 'Crashed!'}
              </div>
            </div>
          </div>

          <div 
            ref={containerRef}
            className="relative w-full aspect-[3/4] bg-zinc-50 dark:bg-zinc-800 rounded-[3rem] border-2 border-black/5 dark:border-white/5 overflow-hidden cursor-none touch-none"
            onMouseMove={movePlayer}
            onTouchMove={movePlayer}
          >
            {/* Player */}
            <div 
              className="absolute bottom-10 w-8 h-8 bg-emerald-500 rounded-lg shadow-lg shadow-emerald-500/40 transition-all duration-75"
              style={{ left: `${playerPosition}%`, transform: 'translateX(-50%)' }}
            />

            {/* Blocks */}
            {blocks.map(block => (
              <div 
                key={block.id}
                className="absolute w-10 h-10 bg-rose-500 rounded-lg shadow-lg shadow-rose-500/20"
                style={{ left: `${block.x}%`, top: `${block.y}%`, transform: 'translateX(-50%)' }}
              />
            ))}
          </div>

          {gameState === 'ended' && (
            <div className="space-y-6 py-12">
              <div className="text-6xl font-black text-zinc-900 dark:text-white">{Math.floor(score / 10)}</div>
              <div>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Game Over!</h2>
                <p className="text-zinc-500 dark:text-zinc-400">You dodged {Math.floor(score / 10)} blocks.</p>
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
      )}
    </div>
  );
};

export default DodgeTheBlocks;
