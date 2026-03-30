import React, { useState, useCallback } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Lock, RefreshCw, Copy, Check } from 'lucide-react';
import { toast } from 'sonner';

const PasswordGenerator: React.FC = () => {
  const { addToHistory } = useAppContext();
  const [length, setLength] = useState<number>(16);
  const [includeUppercase, setIncludeUppercase] = useState<boolean>(true);
  const [includeNumbers, setIncludeNumbers] = useState<boolean>(true);
  const [includeSymbols, setIncludeSymbols] = useState<boolean>(true);
  const [password, setPassword] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const reset = () => {
    setLength(16);
    setIncludeUppercase(true);
    setIncludeNumbers(true);
    setIncludeSymbols(true);
    setPassword('');
    setCopied(false);
  };

  const generate = useCallback(() => {
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    let charset = lowercase;
    if (includeUppercase) charset += uppercase;
    if (includeNumbers) charset += numbers;
    if (includeSymbols) charset += symbols;

    let generatedPassword = '';
    for (let i = 0; i < length; i++) {
      const at = Math.floor(Math.random() * charset.length);
      generatedPassword += charset.charAt(at);
    }

    setPassword(generatedPassword);
    setCopied(false);

    addToHistory({
      type: 'Password',
      input: `Length: ${length}, U:${includeUppercase}, N:${includeNumbers}, S:${includeSymbols}`,
      result: 'Generated',
    });
  }, [length, includeUppercase, includeNumbers, includeSymbols, addToHistory]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    toast.success('Password copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-zinc-50 dark:bg-zinc-800 p-6 rounded-3xl border-2 border-black/5 dark:border-white/5 relative group">
        <div className="text-2xl font-mono font-black text-zinc-900 dark:text-white break-all pr-12">
          {password || 'Click Generate'}
        </div>
        <button
          onClick={copyToClipboard}
          disabled={!password}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white dark:bg-zinc-700 text-zinc-500 dark:text-zinc-300 rounded-xl hover:bg-emerald-500 hover:text-white transition-all disabled:opacity-50"
        >
          {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
        </button>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Password Length: {length}</label>
          </div>
          <input
            type="range"
            min="8"
            max="64"
            value={length}
            onChange={(e) => setLength(parseInt(e.target.value))}
            className="w-full h-2 bg-zinc-200 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <label className="flex items-center gap-3 p-4 bg-zinc-50 dark:bg-zinc-800 rounded-2xl cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-all">
            <input
              type="checkbox"
              checked={includeUppercase}
              onChange={(e) => setIncludeUppercase(e.target.checked)}
              className="w-5 h-5 rounded border-zinc-300 text-emerald-500 focus:ring-emerald-500"
            />
            <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300">Uppercase</span>
          </label>
          <label className="flex items-center gap-3 p-4 bg-zinc-50 dark:bg-zinc-800 rounded-2xl cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-all">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => setIncludeNumbers(e.target.checked)}
              className="w-5 h-5 rounded border-zinc-300 text-emerald-500 focus:ring-emerald-500"
            />
            <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300">Numbers</span>
          </label>
          <label className="flex items-center gap-3 p-4 bg-zinc-50 dark:bg-zinc-800 rounded-2xl cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-all">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={(e) => setIncludeSymbols(e.target.checked)}
              className="w-5 h-5 rounded border-zinc-300 text-emerald-500 focus:ring-emerald-500"
            />
            <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300">Symbols</span>
          </label>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={generate}
          className="flex-grow py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-5 h-5" /> Generate Secure Password
        </button>
        <button
          onClick={reset}
          className="p-4 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 rounded-2xl hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all"
          title="Reset to Defaults"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default PasswordGenerator;
