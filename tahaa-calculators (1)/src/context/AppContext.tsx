import React, { createContext, useContext, useState, useEffect } from 'react';

export type Plan = 'Free' | 'Pro' | 'Ultra' | 'Ultra Pro Max';

interface User {
  username: string;
  plan: Plan;
}

interface HistoryItem {
  id: string;
  type: string;
  input: string;
  result: string;
  timestamp: number;
}

interface HighScores {
  [gameId: string]: number;
}

interface AppContextType {
  user: User | null;
  login: (username: string) => void;
  logout: () => void;
  upgradePlan: (plan: Plan) => void;
  history: HistoryItem[];
  addToHistory: (item: Omit<HistoryItem, 'id' | 'timestamp'>) => void;
  clearHistory: () => void;
  highScores: HighScores;
  updateHighScore: (gameId: string, score: number, type?: 'max' | 'min') => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('tahaa_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [history, setHistory] = useState<HistoryItem[]>(() => {
    const saved = localStorage.getItem('tahaa_history');
    return saved ? JSON.parse(saved) : [];
  });

  const [highScores, setHighScores] = useState<HighScores>(() => {
    const saved = localStorage.getItem('tahaa_highscores');
    return saved ? JSON.parse(saved) : {};
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('tahaa_theme');
    return (saved as 'light' | 'dark') || 'light';
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('tahaa_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('tahaa_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('tahaa_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('tahaa_highscores', JSON.stringify(highScores));
  }, [highScores]);

  useEffect(() => {
    localStorage.setItem('tahaa_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('tahaa_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const login = (username: string) => {
    setUser({ username, plan: 'Free' });
  };

  const logout = () => {
    setUser(null);
  };

  const upgradePlan = (plan: Plan) => {
    if (user) {
      setUser({ ...user, plan });
    }
  };

  const addToHistory = (item: Omit<HistoryItem, 'id' | 'timestamp'>) => {
    const newItem: HistoryItem = {
      ...item,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
    };
    setHistory((prev) => [newItem, ...prev].slice(0, 50));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const updateHighScore = (gameId: string, score: number, type: 'max' | 'min' = 'max') => {
    setHighScores(prev => {
      const currentHigh = prev[gameId];
      if (currentHigh === undefined) {
        return { ...prev, [gameId]: score };
      }
      if (type === 'max' && score > currentHigh) {
        return { ...prev, [gameId]: score };
      }
      if (type === 'min' && score < currentHigh) {
        return { ...prev, [gameId]: score };
      }
      return prev;
    });
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        logout,
        upgradePlan,
        history,
        addToHistory,
        clearHistory,
        highScores,
        updateHighScore,
        theme,
        toggleTheme,
        favorites,
        toggleFavorite,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
