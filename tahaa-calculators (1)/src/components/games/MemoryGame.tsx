import React, { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { Brain, Star, Heart, Zap, Shield, Crown } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const ICONS = [Brain, Star, Heart, Zap, Shield, Crown];

const MemoryGame: React.FC = () => {
  const { updateHighScore } = useAppContext();
  const [cards, setCards] = useState<{ id: number; icon: any; flipped: boolean; matched: boolean }[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    if (gameOver) {
      updateHighScore('memory', moves, 'min');
    }
  }, [gameOver, moves]);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const cardIcons = [...ICONS, ...ICONS];
    const shuffled = cardIcons
      .sort(() => Math.random() - 0.5)
      .map((icon, index) => ({
        id: index,
        icon,
        flipped: false,
        matched: false,
      }));
    setCards(shuffled);
    setFlippedCards([]);
    setMoves(0);
    setGameOver(false);
  };

  const handleCardClick = (id: number) => {
    if (flippedCards.length === 2 || cards[id].flipped || cards[id].matched) return;

    const newCards = [...cards];
    newCards[id].flipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [first, second] = newFlipped;
      if (cards[first].icon === cards[second].icon) {
        newCards[first].matched = true;
        newCards[second].matched = true;
        setCards(newCards);
        setFlippedCards([]);
        if (newCards.every(c => c.matched)) setGameOver(true);
      } else {
        setTimeout(() => {
          newCards[first].flipped = false;
          newCards[second].flipped = false;
          setCards(newCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="w-full h-full bg-zinc-50 dark:bg-zinc-900 flex flex-col items-center justify-center p-6">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Memory Game</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">Moves: {moves}</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            className={cn(
              "w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border border-black/5 dark:border-white/10 transition-all duration-300 transform preserve-3d flex items-center justify-center",
              card.flipped || card.matched 
                ? "bg-emerald-500 text-white rotate-y-180" 
                : "bg-white dark:bg-zinc-800 text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-700"
            )}
          >
            {(card.flipped || card.matched) ? <card.icon className="w-8 h-8" /> : "?"}
          </button>
        ))}
      </div>

      {gameOver && (
        <div className="mt-8 text-center">
          <h3 className="text-xl font-bold text-emerald-500 mb-4">You Won in {moves} moves!</h3>
          <button
            onClick={initializeGame}
            className="px-8 py-3 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
};

export default MemoryGame;
