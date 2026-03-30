import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GAMES } from '../constants';
import { Search, Gamepad2, Lock, Play, Heart } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { AdBanner } from '../components/AdBanner';

const Games: React.FC = () => {
  const [search, setSearch] = useState('');
  const { user, favorites, toggleFavorite } = useAppContext();
  const currentPlan = user?.plan || 'Free';

  const PLAN_LEVELS = { 'Free': 0, 'Pro': 1, 'Ultra': 2, 'Ultra Pro Max': 3 };

  const filteredGames = GAMES.filter(game => 
    game.name.toLowerCase().includes(search.toLowerCase()) ||
    game.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-12">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">
          Mini <span className="text-emerald-500">Games</span>
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8">
          Take a break from calculations and enjoy our collection of addictive mini-games.
        </p>

        <div className="relative max-w-md mx-auto">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-zinc-400" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search games..."
            className="block w-full pl-12 pr-4 py-4 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
          />
        </div>
      </div>

      <AdBanner />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredGames.map((game, index) => {
          const isLocked = PLAN_LEVELS[currentPlan] < PLAN_LEVELS[game.minPlan];
          const isFavorite = favorites.includes(game.id);
          
          return (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="relative"
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleFavorite(game.id);
                }}
                className={cn(
                  "absolute top-6 right-6 z-10 p-3 rounded-2xl transition-all backdrop-blur-md",
                  isFavorite 
                    ? "bg-rose-500 text-white shadow-lg shadow-rose-500/20" 
                    : "bg-black/20 text-white/70 hover:text-rose-500 hover:bg-black/40"
                )}
              >
                <Heart className={cn("w-5 h-5", isFavorite && "fill-current")} />
              </button>

              <Link
                to={`/games/${game.id}`}
                className={cn(
                  "group relative block aspect-[4/3] rounded-[2.5rem] overflow-hidden border transition-all h-full",
                  isLocked ? "border-zinc-200 dark:border-zinc-800" : "border-black/5 dark:border-white/10 hover:border-emerald-500/50"
                )}
              >
                <img 
                  src={`https://picsum.photos/seed/${game.id}/800/600`} 
                  alt={game.name}
                  className={cn(
                    "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110",
                    isLocked && "grayscale opacity-50"
                  )}
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-8 flex flex-col justify-end">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Gamepad2 className="w-5 h-5 text-emerald-500" />
                      <h3 className="text-2xl font-bold text-white">{game.name}</h3>
                    </div>
                    {isLocked && <Lock className="w-5 h-5 text-zinc-400" />}
                  </div>
                  
                  <p className="text-sm text-zinc-300 mb-6 line-clamp-2">
                    {game.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider",
                      game.minPlan === 'Free' ? "text-emerald-400 bg-emerald-400/10" :
                      game.minPlan === 'Pro' ? "text-indigo-400 bg-indigo-400/10" :
                      game.minPlan === 'Ultra' ? "text-amber-400 bg-amber-400/10" :
                      "text-red-400 bg-red-400/10"
                    )}>
                      {game.minPlan}
                    </span>
                    
                    {!isLocked && (
                      <div className="flex items-center gap-2 text-white font-bold text-sm">
                        Play Now <Play className="w-4 h-4 fill-current" />
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {filteredGames.length === 0 && (
        <div className="text-center py-20">
          <p className="text-zinc-500 dark:text-zinc-400">No games found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default Games;
