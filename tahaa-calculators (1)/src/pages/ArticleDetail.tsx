import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ARTICLES, CALCULATORS } from '../constants';
import { ArrowLeft, Clock, Share2, Bookmark, Calculator } from 'lucide-react';
import { AdBanner } from '../components/AdBanner';

const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const article = ARTICLES.find(a => a.id === id);
  const calculator = CALCULATORS.find(c => c.id === id);

  if (!article) return <Navigate to="/articles" replace />;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <Link to="/articles" className="inline-flex items-center gap-2 text-sm font-bold text-zinc-500 hover:text-emerald-500 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Articles
        </Link>
        <div className="flex items-center gap-4">
          <button className="p-2 text-zinc-400 hover:text-emerald-500 transition-colors">
            <Bookmark className="w-5 h-5" />
          </button>
          <button className="p-2 text-zinc-400 hover:text-emerald-500 transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <article className="bg-white dark:bg-zinc-900 rounded-[2.5rem] overflow-hidden border border-black/5 dark:border-white/10 shadow-xl">
        <div className="aspect-[21/9] relative bg-zinc-100 dark:bg-zinc-800">
          <img 
            src={`https://picsum.photos/seed/${article.id}/1200/500`} 
            alt={article.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8">
            <div className="flex items-center gap-3 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
              <Clock className="w-4 h-4" /> 5 Minute Read • {calculator?.category || 'General'}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">{article.title}</h1>
          </div>
        </div>

        <div className="p-8 md:p-12">
          <div 
            className="prose dark:prose-invert prose-emerald max-w-none 
              prose-headings:font-bold prose-headings:tracking-tight
              prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl
              prose-p:text-zinc-600 dark:prose-p:text-zinc-400 prose-p:leading-relaxed
              prose-li:text-zinc-600 dark:prose-li:text-zinc-400
              prose-strong:text-zinc-900 dark:prose-strong:text-white"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          <div className="mt-12 pt-12 border-t border-black/5 dark:border-white/10">
            <div className="bg-zinc-50 dark:bg-zinc-800/50 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                  <Calculator className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-zinc-900 dark:text-white">Ready to calculate?</h4>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">Try the {calculator?.name} now.</p>
                </div>
              </div>
              <Link
                to={`/calculators/${calculator?.id}`}
                className="px-8 py-3 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/20"
              >
                Open Calculator
              </Link>
            </div>
          </div>
        </div>
      </article>

      <AdBanner />
    </div>
  );
};

export default ArticleDetail;
