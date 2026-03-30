import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { GAMES } from '../constants';
import { PlanLock } from '../components/PlanLock';
import { AdBanner } from '../components/AdBanner';
import { ArrowLeft, Trophy, Gamepad2 } from 'lucide-react';

import { useAppContext } from '../context/AppContext';

// Import all games (to be created)
const FlappyBird = React.lazy(() => import('../components/games/FlappyBird'));
const SnakeGame = React.lazy(() => import('../components/games/SnakeGame'));
const TicTacToe = React.lazy(() => import('../components/games/TicTacToe'));
const MemoryGame = React.lazy(() => import('../components/games/MemoryGame'));
const NumberGuess = React.lazy(() => import('../components/games/NumberGuess'));
const ClickerGame = React.lazy(() => import('../components/games/ClickerGame'));
const ReactionTest = React.lazy(() => import('../components/games/ReactionTest'));
const WhackAMole = React.lazy(() => import('../components/games/WhackAMole'));
const SimonSays = React.lazy(() => import('../components/games/SimonSays'));
const MathQuiz = React.lazy(() => import('../components/games/MathQuiz'));
const WordScramble = React.lazy(() => import('../components/games/WordScramble'));
const ColorMatch = React.lazy(() => import('../components/games/ColorMatch'));
const TypingTest = React.lazy(() => import('../components/games/TypingTest'));
const RockPaperScissors = React.lazy(() => import('../components/games/RockPaperScissors'));
const AimTrainer = React.lazy(() => import('../components/games/AimTrainer'));
const Hangman = React.lazy(() => import('../components/games/Hangman'));
const PatternMemory = React.lazy(() => import('../components/games/PatternMemory'));
const Dodger = React.lazy(() => import('../components/games/Dodger'));
const HigherLower = React.lazy(() => import('../components/games/HigherLower'));
const ColorFind = React.lazy(() => import('../components/games/ColorFind'));

const GAME_COMPONENTS: Record<string, React.ComponentType> = {
  flappy: FlappyBird,
  snake: SnakeGame,
  tictactoe: TicTacToe,
  memory: MemoryGame,
  numberguess: NumberGuess,
  clicker: ClickerGame,
  reaction: ReactionTest,
  whackamole: WhackAMole,
  simonsays: SimonSays,
  mathquiz: MathQuiz,
  wordscramble: WordScramble,
  colormatch: ColorMatch,
  typingtest: TypingTest,
  rps: RockPaperScissors,
  aimtrainer: AimTrainer,
  hangman: Hangman,
  patternmemory: PatternMemory,
  dodger: Dodger,
  higherlower: HigherLower,
  colorfind: ColorFind,
};

const GameDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { highScores } = useAppContext();
  const game = GAMES.find(g => g.id === id);

  if (!game) return <Navigate to="/games" replace />;

  const GameComponent = GAME_COMPONENTS[game.id];
  const highScore = highScores[game.id] || 0;

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <Link to="/games" className="inline-flex items-center gap-2 text-sm font-bold text-zinc-500 hover:text-emerald-500 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Games
        </Link>
        <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm">
          <Trophy className="w-4 h-4" /> High Score: {highScore}
          {game.id === 'reaction' ? 'ms' : 
           game.id === 'memory' || game.id === 'numberguess' ? ' moves' : 
           game.id === 'tictactoe' || game.id === 'rps' ? ' wins' : 
           game.id === 'simonsays' || game.id === 'patternmemory' ? ' rounds' : 
           game.id === 'mathquiz' || game.id === 'wordscramble' || game.id === 'colormatch' || game.id === 'hangman' || game.id === 'higherlower' || game.id === 'colorfind' ? ' correct' : 
           game.id === 'clicker' ? ' CPS' : 
           game.id === 'typingtest' ? ' WPM' : 
           game.id === 'aimtrainer' ? ' hits' : 
           ' pts'}
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] p-8 md:p-12 border border-black/5 dark:border-white/10 shadow-xl overflow-hidden">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500">
            <Gamepad2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">{game.name}</h1>
            <p className="text-zinc-500 dark:text-zinc-400">{game.description}</p>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-3xl aspect-video bg-zinc-100 dark:bg-zinc-800 rounded-3xl overflow-hidden relative border border-black/5 dark:border-white/10">
            <PlanLock minPlan={game.minPlan}>
              <React.Suspense fallback={<div className="h-full flex items-center justify-center">Loading Game...</div>}>
                <GameComponent />
              </React.Suspense>
            </PlanLock>
          </div>
        </div>
      </div>

      <AdBanner />
    </div>
  );
};

export default GameDetail;
