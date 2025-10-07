
import React, { useContext } from 'react';
import { AppContext } from '../App';

const Settings = () => {
  const context = useContext(AppContext);

  if (!context) {
    return null;
  }

  const { theme, toggleTheme } = context;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-8 text-center">Configurações</h1>

        <div className="flex items-center justify-between p-4 bg-slate-100 dark:bg-slate-700 rounded-lg">
          <span className="text-lg font-medium">Tema Escuro</span>
          <label htmlFor="theme-toggle" className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              id="theme-toggle" 
              className="sr-only peer"
              checked={theme === 'dark'}
              onChange={toggleTheme}
            />
            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-teal-300 dark:peer-focus:ring-teal-800 rounded-full peer dark:bg-slate-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-500 peer-checked:bg-teal-600"></div>
          </label>
        </div>
        
        <div className="mt-8 text-center text-slate-500 dark:text-slate-400">
            <p>Mais configurações em breve.</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
