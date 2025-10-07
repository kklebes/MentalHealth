
import React, { useState, useContext } from 'react';
import { AppContext } from '../App';
import { MOOD_OPTIONS } from '../constants';
import { Mood } from '../types';
import { useNavigate } from 'react-router-dom';

const MoodLogger = () => {
  const context = useContext(AppContext);
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [notes, setNotes] = useState('');
  
  const today = new Date().toISOString().split('T')[0];
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedMood && context) {
      context.addMoodEntry({
        id: new Date().toISOString(),
        mood: selectedMood,
        notes: notes,
        date: today,
      });
      navigate('/');
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-2 text-center">Como você está se sentindo hoje?</h1>
        <p className="text-center text-slate-500 dark:text-slate-400 mb-8">Selecione o humor que melhor descreve seu dia.</p>
        
        <div className="flex justify-center space-x-2 sm:space-x-4 mb-8">
          {MOOD_OPTIONS.map(({ mood, icon, color }) => (
            <button
              key={mood}
              onClick={() => setSelectedMood(mood)}
              className={`p-4 rounded-full transition-all duration-200 text-5xl ${selectedMood === mood ? 'bg-teal-500 text-white scale-110 shadow-lg' : `${color} bg-slate-100 dark:bg-slate-700 hover:scale-105`}`}
              title={mood}
            >
              {icon}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="notes" className="block text-lg font-medium mb-2">Anotações (opcional)</label>
            <textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Descreva seu dia, pensamentos ou sentimentos..."
              className="w-full p-4 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
              rows={4}
            ></textarea>
          </div>
          <button
            type="submit"
            disabled={!selectedMood}
            className="w-full bg-teal-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-teal-600 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors"
          >
            Salvar Registro
          </button>
        </form>
      </div>
    </div>
  );
};

export default MoodLogger;
