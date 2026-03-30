import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calculator, 
  Gamepad2, 
  BookOpen, 
  ArrowRight, 
  Zap, 
  Shield, 
  Star, 
  History,
  Search
} from 'lucide-react';
import { CALCULATORS, GAMES } from '../constants';
import { useAppContext } from '../context/AppContext';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { AdBanner } from '../components/AdBanner';

const Home: React.FC = () => {
  const { user, history, favorites } = useAppContext();

  const featuredCalculators = CALCULATORS.slice(0, 4);
  const featuredGames = GAMES.slice(0, 3);

  const favoriteItems = [...CALCULATORS, ...GAMES].filter(item => favorites.includes(item.id));

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-zinc-900 dark:bg-zinc-900 py-20 px-8 md:px-16">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-emerald-500/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-indigo-500/20 blur-[100px] rounded-full" />
        
        <div className="relative z-10 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-6"
          >
            <Zap className="w-3 h-3" /> All-in-one Toolkit
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-[1.1]"
          >
            Calculate <span className="text-emerald-500 italic">Everything</span> with Precision.
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-zinc-400 mb-10 leading-relaxed"
          >
            From simple math to complex financial planning and BMI tracking. 
            TAHAA Calculators provides professional tools for everyone.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              to="/calculators"
              className="px-8 py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/20"
            >
              Explore Calculators <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/games"
              className="px-8 py-4 bg-white/10 text-white rounded-2xl font-bold hover:bg-white/20 transition-all backdrop-blur-sm border border-white/10"
            >
              Play Games
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Favorites Section */}
      {favoriteItems.length > 0 && (
        <section>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-rose-500/10 rounded-lg">
              <Star className="w-5 h-5 text-rose-500 fill-current" />
            </div>
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">Your Favorites</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {favoriteItems.map((item) => {
              const isGame = GAMES.some(g => g.id === item.id);
              return (
                <Link
                  key={item.id}
                  to={isGame ? `/games/${item.id}` : `/calculators/${item.id}`}
                  className="group p-4 bg-white dark:bg-zinc-900 rounded-2xl border border-black/5 dark:border-white/10 hover:border-rose-500/50 transition-all hover:shadow-lg text-center"
                >
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 transition-colors",
                    isGame ? "bg-emerald-500/10 text-emerald-500" : "bg-indigo-500/10 text-indigo-500"
                  )}>
                    {isGame ? <Gamepad2 className="w-5 h-5" /> : <Calculator className="w-5 h-5" />}
                  </div>
                  <div className="text-xs font-bold text-zinc-900 dark:text-white truncate">{item.name}</div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <AdBanner />

      {/* Featured Calculators */}
      <section>
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">Featured Calculators</h2>
            <p className="text-zinc-500 dark:text-zinc-400">Our most popular tools for daily use.</p>
          </div>
          <Link to="/calculators" className="text-emerald-500 font-bold flex items-center gap-1 hover:gap-2 transition-all">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCalculators.map((calc, index) => (
            <motion.div
              key={calc.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={`/calculators/${calc.id}`}
                className="group block p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-black/5 dark:border-white/10 hover:border-emerald-500/50 transition-all hover:shadow-xl"
              >
                <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <Calculator className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">{calc.name}</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2">{calc.description}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* History Section (If logged in and has history) */}
      {user && history.length > 0 && (
        <section className="bg-zinc-50 dark:bg-zinc-900/50 rounded-[2rem] p-8 border border-black/5 dark:border-white/10">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-500/10 rounded-lg">
              <History className="w-5 h-5 text-indigo-500" />
            </div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Recent Activity</h2>
          </div>
          <div className="space-y-3">
            {history.slice(0, 3).map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-white dark:bg-zinc-900 rounded-xl border border-black/5 dark:border-white/10">
                <div className="flex items-center gap-4">
                  <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{item.type}</div>
                  <div className="text-sm font-medium text-zinc-900 dark:text-white">{item.input}</div>
                </div>
                <div className="text-emerald-500 font-bold font-mono">{item.result}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Games Section */}
      <section>
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">Mini Games</h2>
            <p className="text-zinc-500 dark:text-zinc-400">Take a break and challenge yourself.</p>
          </div>
          <Link to="/games" className="text-emerald-500 font-bold flex items-center gap-1 hover:gap-2 transition-all">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredGames.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={`/games/${game.id}`}
                className="group relative overflow-hidden rounded-[2rem] aspect-[4/3] block"
              >
                <img 
                  src={`https://picsum.photos/seed/${game.id}/800/600`} 
                  alt={game.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
                  <div className="flex items-center gap-2 mb-2">
                    <Gamepad2 className="w-5 h-5 text-emerald-500" />
                    <h3 className="text-xl font-bold text-white">{game.name}</h3>
                  </div>
                  <p className="text-sm text-zinc-300 line-clamp-2">{game.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-black/5 dark:border-white/10">
          <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-500/20 rounded-2xl flex items-center justify-center mb-6 text-emerald-600 dark:text-emerald-400">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">Secure & Private</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Your data stays in your browser. We don't store your calculations on our servers.
          </p>
        </div>
        <div className="p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-black/5 dark:border-white/10">
          <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-500/20 rounded-2xl flex items-center justify-center mb-6 text-indigo-600 dark:text-indigo-400">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">Educational</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Every calculator comes with a detailed article explaining the math behind it.
          </p>
        </div>
        <div className="p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-black/5 dark:border-white/10">
          <div className="w-12 h-12 bg-amber-100 dark:bg-amber-500/20 rounded-2xl flex items-center justify-center mb-6 text-amber-600 dark:text-amber-400">
            <Star className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">Premium Experience</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Unlock advanced features and remove ads with our affordable subscription plans.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
