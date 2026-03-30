import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ARTICLES, CALCULATORS } from '../constants';
import { Search, BookOpen, ArrowRight, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { AdBanner } from '../components/AdBanner';

const Articles: React.FC = () => {
  const [search, setSearch] = useState('');

  const filteredArticles = ARTICLES.filter(article => 
    article.title.toLowerCase().includes(search.toLowerCase()) ||
    article.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-12">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">
          Educational <span className="text-emerald-500">Articles</span>
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8">
          Learn the math, science, and logic behind our calculators.
        </p>

        <div className="relative max-w-md mx-auto">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-zinc-400" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            className="block w-full pl-12 pr-4 py-4 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
          />
        </div>
      </div>

      <AdBanner />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredArticles.map((article, index) => {
          const calculator = CALCULATORS.find(c => c.id === article.id);
          
          return (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                to={`/articles/${article.id}`}
                className="group block bg-white dark:bg-zinc-900 rounded-3xl border border-black/5 dark:border-white/10 overflow-hidden hover:border-emerald-500/50 transition-all hover:shadow-xl"
              >
                <div className="aspect-video relative overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                  <img 
                    src={`https://picsum.photos/seed/${article.id}/800/450`} 
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm rounded-lg text-[10px] font-bold text-emerald-500 uppercase tracking-wider">
                    {calculator?.category || 'General'}
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex items-center gap-2 text-zinc-400 text-xs mb-3">
                    <Clock className="w-3 h-3" /> 5 min read
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3 group-hover:text-emerald-500 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2 mb-6 leading-relaxed">
                    {calculator?.description}
                  </p>
                  <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm">
                    Read More <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-20">
          <p className="text-zinc-500 dark:text-zinc-400">No articles found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default Articles;
