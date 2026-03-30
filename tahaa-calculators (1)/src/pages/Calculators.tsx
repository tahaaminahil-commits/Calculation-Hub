import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CALCULATORS } from '../constants';
import { Search, Calculator, Lock, Heart } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { AdBanner } from '../components/AdBanner';

const Calculators: React.FC = () => {
  const [search, setSearch] = useState('');
  const { user, favorites, toggleFavorite } = useAppContext();
  const currentPlan = user?.plan || 'Free';

  const PLAN_LEVELS = { 'Free': 0, 'Pro': 1, 'Ultra': 2, 'Ultra Pro Max': 3 };

  const filteredCalculators = CALCULATORS.filter(calc => 
    calc.name.toLowerCase().includes(search.toLowerCase()) ||
    calc.description.toLowerCase().includes(search.toLowerCase()) ||
    calc.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-12">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">
          All <span className="text-emerald-500">Calculators</span>
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8">
          Browse our collection of specialized calculators for math, health, finance, and more.
        </p>

        <div className="relative max-w-md mx-auto">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-zinc-400" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search calculators..."
            className="block w-full pl-12 pr-4 py-4 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
          />
        </div>
      </div>

      <AdBanner />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCalculators.map((calc, index) => {
          const isLocked = PLAN_LEVELS[currentPlan] < PLAN_LEVELS[calc.minPlan];
          const isFavorite = favorites.includes(calc.id);
          
          return (
            <motion.div
              key={calc.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="relative"
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleFavorite(calc.id);
                }}
                className={cn(
                  "absolute top-4 right-4 z-10 p-2 rounded-xl transition-all",
                  isFavorite 
                    ? "bg-rose-500 text-white shadow-lg shadow-rose-500/20" 
                    : "bg-white/80 dark:bg-zinc-800/80 text-zinc-400 hover:text-rose-500 backdrop-blur-sm"
                )}
              >
                <Heart className={cn("w-4 h-4", isFavorite && "fill-current")} />
              </button>

              <Link
                to={`/calculators/${calc.id}`}
                className={cn(
                  "group block p-8 bg-white dark:bg-zinc-900 rounded-3xl border transition-all hover:shadow-xl relative overflow-hidden h-full",
                  isLocked 
                    ? "border-zinc-100 dark:border-zinc-800 opacity-75 grayscale-[0.5]" 
                    : "border-black/5 dark:border-white/10 hover:border-emerald-500/50"
                )}
              >
                {isLocked && (
                  <div className="absolute top-4 left-4 p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-zinc-400">
                    <Lock className="w-4 h-4" />
                  </div>
                )}
                
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors",
                  isLocked 
                    ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-400" 
                    : "bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white"
                )}>
                  <Calculator className="w-7 h-7" />
                </div>

                <div className="mb-4">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 mb-1 block">
                    {calc.category}
                  </span>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white group-hover:text-emerald-500 transition-colors">
                    {calc.name}
                  </h3>
                </div>

                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-6 line-clamp-2">
                  {calc.description}
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-black/5 dark:border-white/10">
                  <span className={cn(
                    "text-xs font-bold px-2 py-1 rounded uppercase tracking-wider",
                    calc.minPlan === 'Free' ? "text-emerald-500 bg-emerald-500/10" :
                    calc.minPlan === 'Pro' ? "text-indigo-500 bg-indigo-500/10" :
                    calc.minPlan === 'Ultra' ? "text-amber-500 bg-amber-500/10" :
                    "text-red-500 bg-red-500/10"
                  )}>
                    {calc.minPlan}
                  </span>
                  <span className="text-sm font-bold text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    Try Now →
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {filteredCalculators.length === 0 && (
        <div className="text-center py-20">
          <p className="text-zinc-500 dark:text-zinc-400">No calculators found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default Calculators;
