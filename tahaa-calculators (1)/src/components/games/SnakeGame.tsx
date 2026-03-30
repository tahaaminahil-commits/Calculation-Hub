import React, { useState, useEffect, useCallback, useRef } from 'react';
import { cn } from '../../lib/utils';
import { useAppContext } from '../../context/AppContext';

const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 15, y: 15 });
  const [dir, setDir] = useState({ x: 0, y: -1 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);

  const GRID_SIZE = 20;
  const gameRef = useRef<HTMLDivElement>(null);

  const moveSnake = useCallback(() => {
    if (gameOver || !gameStarted) return;

    const newSnake = [...snake];
    const head = { x: newSnake[0].x + dir.x, y: newSnake[0].y + dir.y };

    // Wall collision
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      setGameOver(true);
      return;
    }

    // Self collision
    if (newSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
      setGameOver(true);
      return;
    }

    newSnake.unshift(head);

    // Food collision
    if (head.x === food.x && head.y === food.y) {
      setScore(s => s + 10);
      setFood({
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      });
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  }, [snake, dir, food, gameOver, gameStarted]);

  useEffect(() => {
    const interval = setInterval(moveSnake, 150);
    return () => clearInterval(interval);
  }, [moveSnake]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (dir.y === 0) setDir({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (dir.y === 0) setDir({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (dir.x === 0) setDir({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (dir.x === 0) setDir({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [dir]);

  const reset = () => {
    updateHighScore('snake', score);
    setSnake([{ x: 10, y: 10 }]);
    setDir({ x: 0, y: -1 });
    setGameOver(false);
    setScore(0);
    setGameStarted(true);
  };

  const { updateHighScore } = useAppContext();

  return (
    <div className="relative w-full h-full bg-zinc-900 flex items-center justify-center p-4 outline-none" tabIndex={0}>
      <div 
        className="grid bg-zinc-800 border-4 border-zinc-700 rounded-lg overflow-hidden"
        style={{
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          width: 'min(90vw, 400px)',
          aspectRatio: '1/1'
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const isSnake = snake.some(s => s.x === x && s.y === y);
          const isHead = snake[0].x === x && snake[0].y === y;
          const isFood = food.x === x && food.y === y;

          return (
            <div 
              key={i} 
              className={cn(
                "w-full h-full",
                isHead ? "bg-emerald-400 rounded-sm" :
                isSnake ? "bg-emerald-600 rounded-sm" :
                isFood ? "bg-red-500 rounded-full animate-pulse scale-75" :
                "bg-transparent"
              )}
            />
          );
        })}
      </div>

      <div className="absolute top-8 left-8 text-white font-bold text-xl">
        Score: {score}
      </div>

      {!gameStarted && !gameOver && (
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white">
          <h2 className="text-4xl font-black mb-6 italic text-emerald-500">SNAKE</h2>
          <button 
            onClick={() => setGameStarted(true)}
            className="px-8 py-3 bg-emerald-500 rounded-xl font-bold hover:bg-emerald-600 transition-all"
          >
            Start Game
          </button>
          <p className="mt-4 text-sm text-zinc-400">Use Arrow Keys to move</p>
        </div>
      )}

      {gameOver && (
        <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center text-white">
          <h2 className="text-4xl font-black mb-2 text-red-500">GAME OVER</h2>
          <p className="text-xl mb-6">Final Score: {score}</p>
          <button 
            onClick={reset}
            className="px-8 py-3 bg-emerald-500 rounded-xl font-bold hover:bg-emerald-600 transition-all"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
};

export default SnakeGame;
