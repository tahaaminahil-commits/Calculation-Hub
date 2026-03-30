import React from 'react';
import { useAppContext } from '../context/AppContext';
import { 
  User as UserIcon, 
  History, 
  Trophy, 
  Settings, 
  LogOut, 
  ChevronRight, 
  Trash2,
  Zap,
  Shield,
  Star,
  Crown,
  Calculator
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const Profile: React.FC = () => {
  const { user, logout, history, clearHistory, highScores } = useAppContext();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="max-w-md mx-auto mt-20 text-center">
        <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-black/5 dark:border-white/10 shadow-xl">
          <UserIcon className="w-16 h-16 text-zinc-200 dark:text-zinc-800 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Not Logged In</h2>
          <p className="text-zinc-500 dark:text-zinc-400 mb-8">Please log in to view your profile and history.</p>
          <Link to="/login" className="block w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all">
            Login Now
          </Link>
        </div>
      </div>
    );
  }

  const planIcons = {
    'Free': Zap,
    'Pro': Shield,
    'Ultra': Star,
    'Ultra Pro Max': Crown,
  };
  const PlanIcon = planIcons[user.plan];

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const handleClearHistory = () => {
    clearHistory();
    toast.success('History cleared');
  };

  return (
    <div className="max-w-5xl mx-auto py-8 space-y-8">
      {/* Header Card */}
      <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] p-8 md:p-12 border border-black/5 dark:border-white/10 shadow-xl flex flex-col md:flex-row items-center gap-8">
        <div className="w-32 h-32 rounded-[2.5rem] bg-emerald-500 flex items-center justify-center text-white text-5xl font-black shadow-2xl shadow-emerald-500/20">
          {user.username[0].toUpperCase()}
        </div>
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-2">{user.username}</h1>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-sm font-bold">
              <PlanIcon className="w-4 h-4" /> {user.plan} Plan
            </div>
            <span className="text-zinc-400 text-sm">•</span>
            <div className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">
              Member since {new Date().toLocaleDateString()}
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          <Link to="/pricing" className="px-6 py-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white rounded-2xl font-bold hover:bg-zinc-200 transition-all text-sm">
            Manage Plan
          </Link>
          <button onClick={handleLogout} className="p-3 bg-red-50 dark:bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-100 transition-all">
            <LogOut className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* History Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between px-4">
            <div className="flex items-center gap-2">
              <History className="w-5 h-5 text-emerald-500" />
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Calculation History</h2>
            </div>
            {history.length > 0 && (
              <button 
                onClick={handleClearHistory}
                className="text-xs font-bold text-red-500 hover:text-red-600 flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" /> Clear All
              </button>
            )}
          </div>

          <div className="space-y-3">
            {history.length === 0 ? (
              <div className="bg-white dark:bg-zinc-900 rounded-3xl p-12 border border-black/5 dark:border-white/10 text-center">
                <History className="w-12 h-12 text-zinc-100 dark:text-zinc-800 mx-auto mb-4" />
                <p className="text-zinc-500 dark:text-zinc-400">No calculations yet. Start exploring!</p>
              </div>
            ) : (
              history.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-black/5 dark:border-white/10 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-zinc-50 dark:bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-400 group-hover:text-emerald-500 transition-colors">
                      <Calculator className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{item.type}</div>
                      <div className="text-sm font-medium text-zinc-900 dark:text-white">{item.input}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-black text-emerald-500">{item.result}</div>
                    <div className="text-[10px] text-zinc-400">{new Date(item.timestamp).toLocaleTimeString()}</div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* High Scores & Stats */}
        <div className="space-y-8">
          <div className="bg-white dark:bg-zinc-900 rounded-[2rem] p-8 border border-black/5 dark:border-white/10 shadow-lg">
            <div className="flex items-center gap-2 mb-6">
              <Trophy className="w-5 h-5 text-amber-500" />
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Gaming Stats</h2>
            </div>
            
            <div className="space-y-4">
              {Object.entries(highScores).length === 0 ? (
                <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center py-4 italic">
                  No high scores recorded yet.
                </p>
              ) : (
                Object.entries(highScores).map(([gameId, score]) => (
                  <div key={gameId} className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl">
                    <div className="text-sm font-bold text-zinc-900 dark:text-white capitalize">{gameId.replace(/([A-Z])/g, ' $1')}</div>
                    <div className="text-lg font-black text-amber-500">
                      {score}
                      {gameId === 'reaction' ? 'ms' : 
                       gameId === 'memory' || gameId === 'numberGuess' ? ' moves' : 
                       gameId === 'ticTacToe' || gameId === 'rps' ? ' wins' : 
                       gameId === 'simonsays' || gameId === 'patternmemory' ? ' rounds' : 
                       gameId === 'mathquiz' || gameId === 'wordscramble' || gameId === 'colormatch' || gameId === 'hangman' || gameId === 'higherlower' || gameId === 'colorfind' ? ' correct' : 
                       gameId === 'clicker' ? ' CPS' : 
                       gameId === 'typingtest' ? ' WPM' : 
                       gameId === 'aimtrainer' ? ' hits' : 
                       ' pts'}
                    </div>
                  </div>
                ))
              )}
            </div>

            <Link to="/games" className="mt-6 w-full py-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-zinc-200 transition-all">
              Play More Games <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-emerald-500 rounded-[2rem] p-8 text-white shadow-xl shadow-emerald-500/20">
            <h3 className="text-xl font-bold mb-2">Invite Friends</h3>
            <p className="text-sm text-emerald-100 mb-6 leading-relaxed">
              Share TAHAA Calculators with your friends and get 1 month of Pro for free!
            </p>
            <button className="w-full py-3 bg-white text-emerald-500 rounded-xl text-sm font-bold hover:bg-emerald-50 transition-colors">
              Share Link
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
