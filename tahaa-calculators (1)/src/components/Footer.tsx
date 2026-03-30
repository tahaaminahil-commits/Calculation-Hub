import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Github, Twitter, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-zinc-900 border-t border-black/5 dark:border-white/10 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                <Calculator className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
                TAHAA <span className="text-emerald-500">Calculators</span>
              </span>
            </Link>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              The ultimate suite of tools for students, professionals, and curious minds. 
              Accurate, fast, and beautifully designed.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">Tools</h4>
            <ul className="space-y-2">
              <li><Link to="/calculators" className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-emerald-500 transition-colors">Calculators</Link></li>
              <li><Link to="/articles" className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-emerald-500 transition-colors">Articles</Link></li>
              <li><Link to="/games" className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-emerald-500 transition-colors">Mini Games</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">Support</h4>
            <ul className="space-y-2">
              <li><Link to="/pricing" className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-emerald-500 transition-colors">Pricing</Link></li>
              <li><Link to="/faq" className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-emerald-500 transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-emerald-500 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-full text-zinc-600 dark:text-zinc-400 hover:text-emerald-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-full text-zinc-600 dark:text-zinc-400 hover:text-emerald-500 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-full text-zinc-600 dark:text-zinc-400 hover:text-emerald-500 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-black/5 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            © 2026 TAHAA Calculators. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link to="/privacy" className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-emerald-500">Privacy Policy</Link>
            <Link to="/terms" className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-emerald-500">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
