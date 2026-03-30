import React, { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '../../context/AppContext';

const FlappyBird: React.FC = () => {
  const [birdPos, setBirdPos] = useState(250);
  const [gameHasStarted, setGameHasStarted] = useState(false);
  const [pipeHeight, setPipeHeight] = useState(200);
  const [pipeLeft, setPipeLeft] = useState(500);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const BIRD_SIZE = 20;
  const GAME_HEIGHT = 400;
  const GAME_WIDTH = 500;
  const GRAVITY = 4;
  const JUMP_HEIGHT = 60;
  const PIPE_WIDTH = 40;
  const PIPE_GAP = 150;

  useEffect(() => {
    let timeId: any;
    if (gameHasStarted && birdPos < GAME_HEIGHT - BIRD_SIZE && birdPos > 0) {
      timeId = setInterval(() => {
        setBirdPos(birdPos => birdPos + GRAVITY);
      }, 24);
    } else if (gameHasStarted) {
      setGameOver(true);
      setGameHasStarted(false);
    }
    return () => clearInterval(timeId);
  }, [birdPos, gameHasStarted]);

  useEffect(() => {
    let pipeId: any;
    if (gameHasStarted && pipeLeft >= -PIPE_WIDTH) {
      pipeId = setInterval(() => {
        setPipeLeft(pipeLeft => pipeLeft - 5);
      }, 24);
      return () => clearInterval(pipeId);
    } else if (gameHasStarted) {
      setPipeLeft(GAME_WIDTH);
      setPipeHeight(Math.floor(Math.random() * (GAME_HEIGHT - PIPE_GAP)));
      setScore(score => score + 1);
    }
  }, [gameHasStarted, pipeLeft]);

  useEffect(() => {
    const hasCollidedWithTopPipe = birdPos >= 0 && birdPos < pipeHeight;
    const hasCollidedWithBottomPipe = birdPos <= GAME_HEIGHT && birdPos >= pipeHeight + PIPE_GAP;

    if (pipeLeft >= 0 && pipeLeft <= PIPE_WIDTH && (hasCollidedWithTopPipe || hasCollidedWithBottomPipe)) {
      setGameOver(true);
      setGameHasStarted(false);
    }
  }, [birdPos, pipeHeight, pipeLeft]);

  const handleClick = () => {
    if (!gameHasStarted) {
      if (gameOver) resetGame();
      else setGameHasStarted(true);
    } else {
      let newBirdPos = birdPos - JUMP_HEIGHT;
      if (newBirdPos < 0) setBirdPos(0);
      else setBirdPos(newBirdPos);
    }
  };

  const resetGame = () => {
    updateHighScore('flappy', score);
    setBirdPos(250);
    setScore(0);
    setGameOver(false);
    setPipeLeft(500);
    setGameHasStarted(true);
  };

  const { updateHighScore } = useAppContext();

  return (
    <div 
      className="relative bg-sky-400 overflow-hidden cursor-pointer flex items-center justify-center w-full h-full"
      onClick={handleClick}
    >
      <div 
        className="absolute bg-yellow-400 rounded-full border-2 border-black"
        style={{
          top: birdPos,
          left: 100,
          width: BIRD_SIZE,
          height: BIRD_SIZE,
          transition: 'top 0.1s ease-out'
        }}
      />
      
      {/* Top Pipe */}
      <div 
        className="absolute bg-green-500 border-x-4 border-b-4 border-black"
        style={{
          top: 0,
          left: pipeLeft,
          width: PIPE_WIDTH,
          height: pipeHeight
        }}
      />

      {/* Bottom Pipe */}
      <div 
        className="absolute bg-green-500 border-x-4 border-t-4 border-black"
        style={{
          top: pipeHeight + PIPE_GAP,
          left: pipeLeft,
          width: PIPE_WIDTH,
          height: GAME_HEIGHT - pipeHeight - PIPE_GAP
        }}
      />

      <div className="absolute top-4 right-4 text-white font-bold text-2xl drop-shadow-md">
        {score}
      </div>

      {!gameHasStarted && (
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center p-4">
          {gameOver ? (
            <>
              <h2 className="text-4xl font-black mb-2">GAME OVER</h2>
              <p className="text-xl mb-6">Score: {score}</p>
              <button className="px-8 py-3 bg-emerald-500 rounded-xl font-bold hover:bg-emerald-600 transition-colors">
                Try Again
              </button>
            </>
          ) : (
            <>
              <h2 className="text-4xl font-black mb-4 italic">FLAPPY BIRD</h2>
              <p className="text-lg animate-pulse">Click to Start & Jump</p>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default FlappyBird;
