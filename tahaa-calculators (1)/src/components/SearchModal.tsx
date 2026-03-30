import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Calculator, Gamepad2, BookOpen, ArrowRight } from 'lucide-react';
import { CALCULATORS, GAMES, ARTICLES } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const searchIn = (items: any[], q: string, fields: string[]) => {
    const lowerQ = q.toLowerCase();
    return items.filter(item => 
      fields.some(field => {
        const val = item[field];
        return typeof val === 'string' && val.toLowerCase().includes(lowerQ);
      })
    );
  };

  const results = {
    calculators: searchIn(CALCULATORS, query, ['name', 'description', 'category']).slice(0, 5),
    games: searchIn(GAMES, query, ['name', 'description']).slice(0, 5),
    articles: searchIn(ARTICLES, query, ['title', 'content']).slice(0, 5),
  };

  const hasResults = query.length > 0 && (results.calculators.length > 0 || results.games.length > 0 || results.articles.length > 0);

  const handleSelect = (path: string) => {
    navigate(path);
    onClose();
    setQuery('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="relative w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl border border-black/5 dark:border-white/10 overflow-hidden"
          >
            <div className="p-4 border-b border-black/5 dark:border-white/10 flex items-center gap-4">
              <Search className="w-6 h-6 text-zinc-400" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for calculators, games, or articles..."
                className="flex-1 bg-transparent border-none outline-none text-lg text-zinc-900 dark:text-white placeholder-zinc-400"
              />
              <button onClick={onClose} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition-colors">
                <X className="w-5 h-5 text-zinc-400" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4">
              {query.length === 0 ? (
                <div className="py-12 text-center">
                  <Search className="w-12 h-12 text-zinc-200 dark:text-zinc-800 mx-auto mb-4" />
                  <p className="text-zinc-500 dark:text-zinc-400">Start typing to search across TAHAA Calculators.</p>
                </div>
              ) : !hasResults ? (
                <div className="py-12 text-center">
                  <p className="text-zinc-500 dark:text-zinc-400">No results found for "{query}"</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {results.calculators.length > 0 && (
                    <div>
                      <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3 px-2">Calculators</h4>
                      <div className="space-y-1">
                        {results.calculators.map(calc => (
                          <button
                            key={calc.id}
                            onClick={() => handleSelect(`/calculators/${calc.id}`)}
                            className="w-full flex items-center gap-4 p-3 rounded-2xl hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-colors text-left group"
                          >
                            <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500">
                              <Calculator className="w-5 h-5" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm font-bold text-zinc-900 dark:text-white">{calc.name}</div>
                              <div className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1">{calc.description}</div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-zinc-300 group-hover:text-emerald-500 transition-colors" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {results.games.length > 0 && (
                    <div>
                      <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3 px-2">Games</h4>
                      <div className="space-y-1">
                        {results.games.map(game => (
                          <button
                            key={game.id}
                            onClick={() => handleSelect(`/games/${game.id}`)}
                            className="w-full flex items-center gap-4 p-3 rounded-2xl hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors text-left group"
                          >
                            <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-500">
                              <Gamepad2 className="w-5 h-5" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm font-bold text-zinc-900 dark:text-white">{game.name}</div>
                              <div className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1">{game.description}</div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-zinc-300 group-hover:text-indigo-500 transition-colors" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {results.articles.length > 0 && (
                    <div>
                      <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3 px-2">Articles</h4>
                      <div className="space-y-1">
                        {results.articles.map(article => (
                          <button
                            key={article.id}
                            onClick={() => handleSelect(`/articles/${article.id}`)}
                            className="w-full flex items-center gap-4 p-3 rounded-2xl hover:bg-amber-50 dark:hover:bg-amber-500/10 transition-colors text-left group"
                          >
                            <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500">
                              <BookOpen className="w-5 h-5" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm font-bold text-zinc-900 dark:text-white">{article.title}</div>
                              <div className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1">Learn how it works</div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-zinc-300 group-hover:text-amber-500 transition-colors" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
            
            <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 border-t border-black/5 dark:border-white/10 flex justify-between items-center">
              <div className="flex gap-4">
                <div className="flex items-center gap-1 text-[10px] font-bold text-zinc-400 uppercase">
                  <kbd className="px-1.5 py-0.5 bg-white dark:bg-zinc-800 border border-black/5 dark:border-white/10 rounded shadow-sm">ESC</kbd> to close
                </div>
              </div>
              <div className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">
                TAHAA Search
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
