import React from 'react';
import { useAppContext } from '../context/AppContext';
import { ExternalLink } from 'lucide-react';

export const AdBanner: React.FC = () => {
  const { user } = useAppContext();

  // Only show for Free users (or not logged in)
  if (user && user.plan !== 'Free') return null;

  return (
    <div className="w-full bg-zinc-100 dark:bg-zinc-800 border border-black/5 dark:border-white/10 rounded-xl p-4 my-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
          Sponsored
        </div>
        <div>
          <h4 className="text-sm font-bold text-zinc-900 dark:text-white">Upgrade to Pro today!</h4>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Remove all ads and unlock advanced calculators.</p>
        </div>
      </div>
      <a 
        href="/pricing" 
        className="flex items-center gap-2 px-4 py-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-lg text-xs font-bold hover:opacity-90 transition-opacity"
      >
        Learn More <ExternalLink className="w-3 h-3" />
      </a>
    </div>
  );
};
