import React from 'react';
import { useAppContext, Plan } from '../context/AppContext';
import { Check, Zap, Shield, Star, Crown } from 'lucide-react';
import { cn } from '../lib/utils';

const Pricing: React.FC = () => {
  const { user, upgradePlan } = useAppContext();

  const plans: { name: Plan; price: string; description: string; features: string[]; icon: any; color: string }[] = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for casual users.',
      features: ['Basic Calculators', 'BMI & Age Calculators', 'Simple Games', 'Ads included'],
      icon: Zap,
      color: 'zinc',
    },
    {
      name: 'Pro',
      price: '$9',
      description: 'For students and professionals.',
      features: ['All Free features', 'Scientific Calculator', 'EMI Calculator', 'Tic Tac Toe Game', 'No Ads'],
      icon: Shield,
      color: 'emerald',
    },
    {
      name: 'Ultra',
      price: '$19',
      description: 'Advanced tools for power users.',
      features: ['All Pro features', 'GPA Calculator', 'Unit Converter', 'Memory Game', 'Calculation History'],
      icon: Star,
      color: 'indigo',
    },
    {
      name: 'Ultra Pro Max',
      price: '$29',
      description: 'The ultimate experience.',
      features: ['All Ultra features', 'Noob Miner Clicker', 'Priority Support', 'Early Access', 'All Features Unlocked'],
      icon: Crown,
      color: 'amber',
    },
  ];

  return (
    <div className="py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">
          Simple, Transparent <span className="text-emerald-500">Pricing</span>
        </h1>
        <p className="text-lg text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">
          Choose the plan that's right for you. Upgrade or downgrade at any time.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={cn(
              "relative bg-white dark:bg-zinc-900 rounded-3xl p-8 shadow-xl border transition-all hover:scale-[1.02]",
              user?.plan === plan.name
                ? "border-emerald-500 ring-2 ring-emerald-500/20"
                : "border-black/5 dark:border-white/10"
            )}
          >
            {user?.plan === plan.name && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Current Plan
              </div>
            )}

            <div className={cn(
              "w-12 h-12 rounded-2xl flex items-center justify-center mb-6",
              plan.color === 'zinc' ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400" :
              plan.color === 'emerald' ? "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400" :
              plan.color === 'indigo' ? "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400" :
              "bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400"
            )}>
              <plan.icon className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-1">{plan.name}</h3>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-3xl font-bold text-zinc-900 dark:text-white">{plan.price}</span>
              <span className="text-zinc-500 dark:text-zinc-400 text-sm">/month</span>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-8">{plan.description}</p>

            <ul className="space-y-4 mb-8">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <div className="mt-1 bg-emerald-500/10 rounded-full p-0.5">
                    <Check className="w-3 h-3 text-emerald-500" />
                  </div>
                  <span className="text-sm text-zinc-600 dark:text-zinc-300">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => {
                if (!user) return window.location.href = '/login';
                upgradePlan(plan.name);
              }}
              className={cn(
                "w-full py-3 rounded-xl font-bold transition-all",
                user?.plan === plan.name
                  ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-400 cursor-default"
                  : "bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-500/20"
              )}
            >
              {user?.plan === plan.name ? 'Active' : 'Select Plan'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
