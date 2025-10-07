
import React, { useState, useEffect, createContext, useCallback } from 'react';
import { HashRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { MoodEntry, HabitEntry } from './types';
import Dashboard from './components/Dashboard';
import MoodLogger from './components/MoodLogger';
import HabitTracker from './components/HabitTracker';
import Reports from './components/Reports';
import WellnessHub from './components/WellnessHub';
import VentingJournal from './components/VentingJournal';
import SupportCenter from './components/SupportCenter';
import Settings from './components/Settings';
import Login from './components/Login';

interface AppContextType {
  moodEntries: MoodEntry[];
  habitEntries: HabitEntry[];
  addMoodEntry: (entry: MoodEntry) => void;
  addHabitEntry: (entry: HabitEntry) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const AppContext = createContext<AppContextType | null>(null);

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => sessionStorage.getItem('isAuthenticated') === 'true');
  
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>(() => {
    const saved = localStorage.getItem('moodEntries');
    return saved ? JSON.parse(saved) : [];
  });

  const [habitEntries, setHabitEntries] = useState<HabitEntry[]>(() => {
    const saved = localStorage.getItem('habitEntries');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('moodEntries', JSON.stringify(moodEntries));
  }, [moodEntries]);

  useEffect(() => {
    localStorage.setItem('habitEntries', JSON.stringify(habitEntries));
  }, [habitEntries]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);


  const addMoodEntry = useCallback((entry: MoodEntry) => {
    setMoodEntries(prev => [...prev.filter(e => e.date !== entry.date), entry]);
  }, []);

  const addHabitEntry = useCallback((entry: HabitEntry) => {
    setHabitEntries(prev => [...prev.filter(e => e.date !== entry.date), entry]);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const handleLoginSuccess = () => {
    sessionStorage.setItem('isAuthenticated', 'true');
    setIsAuthenticated(true);
  };
  
  const handleLogout = () => {
    sessionStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
  };

  const contextValue = {
    moodEntries,
    habitEntries,
    addMoodEntry,
    addHabitEntry,
    theme,
    toggleTheme,
  };

  if (!isAuthenticated) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <AppContext.Provider value={contextValue}>
      <HashRouter>
        <div className="flex h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
          <Navbar onLogout={handleLogout} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/log-mood" element={<MoodLogger />} />
              <Route path="/log-habits" element={<HabitTracker />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/wellness" element={<WellnessHub />} />
              <Route path="/journal" element={<VentingJournal />} />
              <Route path="/support" element={<SupportCenter />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </HashRouter>
    </AppContext.Provider>
  );
};

const Navbar = ({ onLogout }: { onLogout: () => void }) => {
    const location = useLocation();
    const linkClasses = "flex items-center p-3 my-1 rounded-lg transition-colors";
    const activeClasses = "bg-teal-500 text-white shadow-lg";
    const inactiveClasses = "text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700";
    
    const getLinkClass = (path: string) => {
        return `${linkClasses} ${location.pathname === path ? activeClasses : inactiveClasses}`;
    };

    const navItems = [
        { path: '/', icon: <HomeIcon />, label: 'Dashboard' },
        { path: '/log-mood', icon: <SmileIcon/>, label: 'Registrar Humor' },
        { path: '/log-habits', icon: <HeartIcon />, label: 'Registrar Hábitos' },
        { path: '/reports', icon: <ChartIcon />, label: 'Relatórios' },
        { path: '/wellness', icon: <SparklesIcon />, label: 'Bem-Estar' },
        { path: '/journal', icon: <BookIcon />, label: 'Desabafar' },
        { path: '/support', icon: <LifeBuoyIcon />, label: 'Apoio' },
        { path: '/settings', icon: <SettingsIcon />, label: 'Configurações' },
    ];

    return (
        <nav className="w-64 bg-white dark:bg-slate-800 shadow-md flex flex-col flex-shrink-0 p-4 hidden md:block">
            <div className="text-2xl font-bold text-teal-600 dark:text-teal-400 mb-8 flex items-center">
                <BrainIcon />
                <span className="ml-2">MentalHealth</span>
            </div>
            <ul className="flex-grow">
                {navItems.map(item => (
                    <li key={item.path}>
                        <NavLink to={item.path} className={getLinkClass(item.path)}>
                            {item.icon}
                            <span className="ml-4 font-medium">{item.label}</span>
                        </NavLink>
                    </li>
                ))}
            </ul>
             <div>
                <button onClick={onLogout} className={`${linkClasses} ${inactiveClasses} w-full`}>
                    <LogoutIcon />
                    <span className="ml-4 font-medium">Sair</span>
                </button>
            </div>
        </nav>
    );
}

// SVG Icons
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const SmileIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const HeartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>;
const ChartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
const SparklesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m1-12a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1h-6a1 1 0 01-1-1V6z" /></svg>;
const BookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;
const LifeBuoyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const SettingsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const BrainIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 8h6m-3-4a3.123 3.123 0 013.123 3.123v0a3.123 3.123 0 01-3.123 3.123h-1.45a3.123 3.123 0 01-3.123-3.123v0A3.123 3.123 0 017.623 4h0M9 12h.01M15 12h.01M9 16h6m-6 4h6m-3-8a3 3 0 00-3 3v1a3 3 0 003 3h1a3 3 0 003-3v-1a3 3 0 00-3-3h-1z" /></svg>;
const LogoutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>;

export default App;
