import React, { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { useAppContext } from '../../context/AppContext';

const TicTacToe: React.FC = () => {
  const { updateHighScore, highScores } = useAppContext();
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState<string | null>(null);
  const [isDraw, setIsDraw] = useState(false);
  const [wins, setWins] = useState(highScores['ticTacToe'] || 0);

  useEffect(() => {
    if (winner === 'X') {
      const newWins = wins + 1;
      setWins(newWins);
      updateHighScore('ticTacToe', newWins);
    }
  }, [winner]);

  const calculateWinner = (squares: (string | null)[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handleClick = (i: number) => {
    if (winner || board[i] || !isXNext) return;
    
    const newBoard = [...board];
    newBoard[i] = 'X';
    setBoard(newBoard);
    setIsXNext(false);
  };

  // AI Move
  useEffect(() => {
    if (!isXNext && !winner && !board.every(s => s !== null)) {
      const timer = setTimeout(() => {
        const emptySquares = board.map((s, i) => s === null ? i : null).filter(s => s !== null) as number[];
        if (emptySquares.length > 0) {
          const randomIndex = emptySquares[Math.floor(Math.random() * emptySquares.length)];
          const newBoard = [...board];
          newBoard[randomIndex] = 'O';
          setBoard(newBoard);
          setIsXNext(true);
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isXNext, board, winner]);

  useEffect(() => {
    const win = calculateWinner(board);
    if (win) setWinner(win);
    else if (board.every(s => s !== null)) setIsDraw(true);
  }, [board]);

  const reset = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setIsDraw(false);
  };

  return (
    <div className="w-full h-full bg-zinc-50 dark:bg-zinc-900 flex flex-col items-center justify-center p-6">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Tic Tac Toe</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {winner ? `Winner: ${winner}` : isDraw ? "It's a Draw!" : `Next Player: ${isXNext ? 'You (X)' : 'AI (O)'}`}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {board.map((square, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className={cn(
              "w-20 h-20 sm:w-24 sm:h-24 bg-white dark:bg-zinc-800 rounded-2xl border border-black/5 dark:border-white/10 text-4xl font-black flex items-center justify-center transition-all active:scale-95 shadow-sm",
              square === 'X' ? "text-emerald-500" : "text-indigo-500",
              !square && !winner && isXNext && "hover:bg-zinc-50 dark:hover:bg-zinc-700 cursor-pointer"
            )}
          >
            {square}
          </button>
        ))}
      </div>

      {(winner || isDraw) && (
        <button
          onClick={reset}
          className="mt-8 px-8 py-3 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
        >
          Play Again
        </button>
      )}
    </div>
  );
};

export default TicTacToe;
