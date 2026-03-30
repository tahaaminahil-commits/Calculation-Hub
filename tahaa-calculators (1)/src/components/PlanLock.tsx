import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, ArrowRight } from 'lucide-react';
import { useAppContext, Plan } from '../context/AppContext';

interface PlanLockProps {
  children: React.ReactNode;
  minPlan: Plan;
}

const PLAN_LEVELS: Record<Plan, number> = {
  'Free': 0,
  'Pro': 1,
  'Ultra': 2,
  'Ultra Pro Max': 3,
};

export const PlanLock: React.FC<PlanLockProps> = ({ children, minPlan }) => {
  const { user } = useAppContext();
  
  const currentPlan = user?.plan || 'Free';
  const isUnlocked = PLAN_LEVELS[currentPlan] >= PLAN_LEVELS[minPlan];

  if (isUnlocked) return <>{children}</>;

  return (
    <div className="relative group">
      <div className="blur-sm pointer-events-none select-none">
        {children}
      </div>
      <div className="absolute inset-0 flex items-center justify-center bg-white/40 dark:bg-zinc-900/40 backdrop-blur-[2px] rounded-xl border border-black/5 dark:border-white/10">
        <div className="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-xl border border-black/5 dark:border-white/10 text-center max-w-xs mx-auto transform transition-transform group-hover:scale-105">
          <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="text-emerald-600 dark:text-emerald-400 w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Premium Feature</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
            This calculator requires a <span className="font-bold text-emerald-500">{minPlan}</span> plan or higher.
          </p>
          <Link
            to="/pricing"
            className="inline-flex items-center gap-2 px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors text-sm font-bold w-full justify-center"
          >
            Upgrade Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
