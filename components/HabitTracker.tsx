
import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../App';
import { useNavigate } from 'react-router-dom';
import { HabitEntry } from '../types';

const HabitTracker = () => {
  const context = useContext(AppContext);
  const navigate = useNavigate();
  const today = new Date().toISOString().split('T')[0];

  const getTodayHabit = (): HabitEntry => {
    const todayEntry = context?.habitEntries.find(e => e.date === today);
    return todayEntry || {
      id: '',
      date: today,
      sleep: 8,
      exercise: 30,
      hydration: 2,
      meditation: 10,
    };
  }

  const [habits, setHabits] = useState<Omit<HabitEntry, 'id' | 'date'>>(getTodayHabit());

  useEffect(() => {
    setHabits(getTodayHabit());
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [context?.habitEntries]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setHabits(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (context) {
      context.addHabitEntry({
        ...habits,
        id: new Date().toISOString(),
        date: today,
      });
      navigate('/');
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-2 text-center">Registro de Hábitos</h1>
        <p className="text-center text-slate-500 dark:text-slate-400 mb-8">Acompanhe suas rotinas de autocuidado de hoje.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <HabitInput
            label="Sono"
            name="sleep"
            value={habits.sleep}
            onChange={handleInputChange}
            unit="horas"
            icon="🌙"
          />
          <HabitInput
            label="Exercício"
            name="exercise"
            value={habits.exercise}
            onChange={handleInputChange}
            unit="minutos"
            icon="🏃"
          />
          <HabitInput
            label="Hidratação"
            name="hydration"
            value={habits.hydration}
            onChange={handleInputChange}
            unit="litros"
            icon="💧"
            step={0.1}
          />
          <HabitInput
            label="Meditação"
            name="meditation"
            value={habits.meditation}
            onChange={handleInputChange}
            unit="minutos"
            icon="🧘"
          />
          <button
            type="submit"
            className="w-full bg-sky-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-sky-600 transition-colors"
          >
            Salvar Hábitos
          </button>
        </form>
      </div>
    </div>
  );
};

interface HabitInputProps {
    label: string;
    name: string;
    value: number;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    unit: string;
    icon: string;
    step?: number;
}

const HabitInput: React.FC<HabitInputProps> = ({ label, name, value, onChange, unit, icon, step = 1 }) => (
    <div>
        <label htmlFor={name} className="flex items-center text-lg font-medium mb-2">
            <span className="text-2xl mr-3">{icon}</span>
            {label}
        </label>
        <div className="flex items-center">
            <input
                type="number"
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                step={step}
                min="0"
                className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
            />
            <span className="ml-4 text-slate-500 dark:text-slate-400 w-20">{unit}</span>
        </div>
    </div>
);

export default HabitTracker;
