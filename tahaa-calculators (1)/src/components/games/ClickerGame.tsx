import React, { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { Pickaxe, Zap, TrendingUp, ShoppingCart, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '../../context/AppContext';

interface Upgrade {
  id: string;
  name: string;
  cost: number;
  cps: number;
  icon: any;
}

const UPGRADES: Upgrade[] = [
  { id: 'pick1', name: 'Iron Pickaxe', cost: 50, cps: 1, icon: Pickaxe },
  { id: 'pick2', name: 'Gold Pickaxe', cost: 250, cps: 5, icon: Pickaxe },
  { id: 'drill', name: 'Drill Machine', cost: 1000, cps: 25, icon: Zap },
  { id: 'factory', name: 'Mining Factory', cost: 5000, cps: 150, icon: TrendingUp },
];

const ClickerGame: React.FC = () => {
  const { updateHighScore } = useAppContext();
  const [resources, setResources] = useState(0);
  const [cps, setCps] = useState(0);

  useEffect(() => {
    if (cps > 0) {
      updateHighScore('clicker', cps);
    }
  }, [cps]);
  const [owned, setOwned] = useState<Record<string, number>>({});
  const [clicks, setClicks] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setResources(r => r + cps);
    }, 1000);
    return () => clearInterval(interval);
  }, [cps]);

  const handleClick = (e: React.MouseEvent) => {
    setResources(r => r + 1);
    const id = Date.now();
    setClicks(prev => [...prev, { id, x: e.clientX, y: e.clientY }]);
    setTimeout(() => {
      setClicks(prev => prev.filter(c => c.id !== id));
    }, 1000);
  };

  const buyUpgrade = (upgrade: Upgrade) => {
    if (resources >= upgrade.cost) {
      setResources(r => r - upgrade.cost);
      setCps(c => c + upgrade.cps);
      setOwned(prev => ({ ...prev, [upgrade.id]: (prev[upgrade.id] || 0) + 1 }));
    }
  };

  return (
    <div className="w-full h-full bg-zinc-950 flex flex-col md:flex-row overflow-hidden">
      {/* Left: Mining Area */}
      <div className="flex-1 relative flex flex-col items-center justify-center p-8 border-r border-white/10">
        <div className="absolute top-8 left-8">
          <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-1">Resources</div>
          <div className="text-4xl font-black text-white">{Math.floor(resources).toLocaleString()}</div>
          <div className="text-xs font-bold text-emerald-500 mt-1">+{cps}/sec</div>
        </div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleClick}
          className="w-48 h-48 bg-zinc-800 rounded-full border-8 border-zinc-700 shadow-2xl flex items-center justify-center group relative"
        >
          <div className="absolute inset-0 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all" />
          <Pickaxe className="w-20 h-20 text-emerald-500 transform group-hover:rotate-12 transition-transform" />
        </motion.button>

        <AnimatePresence>
          {clicks.map(click => (
            <motion.div
              key={click.id}
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 0, y: -100 }}
              exit={{ opacity: 0 }}
              className="fixed pointer-events-none text-emerald-400 font-black text-xl z-50"
              style={{ left: click.x, top: click.y }}
            >
              +1
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Right: Shop */}
      <div className="w-full md:w-80 bg-zinc-900 p-6 overflow-y-auto">
        <div className="flex items-center gap-2 mb-6">
          <ShoppingCart className="w-5 h-5 text-emerald-500" />
          <h3 className="text-xl font-bold text-white">Upgrade Shop</h3>
        </div>

        <div className="space-y-4">
          {UPGRADES.map(upgrade => {
            const canAfford = resources >= upgrade.cost;
            const count = owned[upgrade.id] || 0;
            return (
              <button
                key={upgrade.id}
                onClick={() => buyUpgrade(upgrade)}
                disabled={!canAfford}
                className={cn(
                  "w-full p-4 rounded-2xl border transition-all text-left flex items-center justify-between",
                  canAfford 
                    ? "bg-zinc-800 border-white/10 hover:border-emerald-500/50" 
                    : "bg-zinc-900 border-white/5 opacity-50 cursor-not-allowed"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-zinc-700 rounded-lg">
                    <upgrade.icon className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{upgrade.name}</div>
                    <div className="text-xs text-zinc-500">${upgrade.cost} • +{upgrade.cps}/s</div>
                  </div>
                </div>
                <div className="text-lg font-black text-zinc-700">{count}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ClickerGame;
