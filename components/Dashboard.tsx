
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../App';
import { MOOD_OPTIONS } from '../constants';
import { Mood } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const moodToNumber = (mood: Mood) => {
    switch(mood) {
        case Mood.Irritado: return 1;
        case Mood.Triste: return 2;
        case Mood.Ansioso: return 3;
        case Mood.Calmo: return 4;
        case Mood.Feliz: return 5;
        default: return 3;
    }
};

const Card = ({ title, children, className }: { title: string, children: React.ReactNode, className?: string }) => (
    <div className={`bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg ${className}`}>
        <h3 className="font-bold text-xl mb-4 text-slate-700 dark:text-slate-300">{title}</h3>
        {children}
    </div>
);


const Dashboard = () => {
  const context = useContext(AppContext);

  if (!context) {
    return <div>Carregando...</div>;
  }

  const { moodEntries, habitEntries } = context;

  const lastMoodEntry = moodEntries.length > 0 ? moodEntries.slice().sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0] : null;
  const moodInfo = lastMoodEntry ? MOOD_OPTIONS.find(m => m.mood === lastMoodEntry.mood) : null;
  
  const lastHabitEntry = habitEntries.length > 0 ? habitEntries.slice().sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0] : null;
  
  const chartData = moodEntries
    .slice(-7)
    .sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(entry => ({
      name: new Date(entry.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit'}),
      humor: moodToNumber(entry.mood)
    }));

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100">Seu Resumo</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Como você está?">
            {moodInfo ? (
                <div className="flex items-center space-x-4">
                    <span className={`text-5xl ${moodInfo.color}`}>{moodInfo.icon}</span>
                    <div>
                        <p className="text-2xl font-semibold">{moodInfo.mood}</p>
                        <p className="text-sm text-slate-500">{new Date(lastMoodEntry!.date).toLocaleDateString()}</p>
                    </div>
                </div>
            ) : (
                <p className="text-slate-500">Nenhum humor registrado hoje.</p>
            )}
        </Card>
        <Card title="Últimos Hábitos">
            {lastHabitEntry ? (
                <div className="space-y-2 text-slate-600 dark:text-slate-400">
                    <p><strong>Sono:</strong> {lastHabitEntry.sleep} horas</p>
                    <p><strong>Exercício:</strong> {lastHabitEntry.exercise} min</p>
                    <p><strong>Hidratação:</strong> {lastHabitEntry.hydration} L</p>
                </div>
            ) : (
                <p>Nenhum hábito registrado.</p>
            )}
        </Card>
        <Link to="/log-mood" className="bg-teal-500 text-white p-6 rounded-xl shadow-lg flex flex-col items-center justify-center hover:bg-teal-600 transition-all">
            <span className="text-4xl">😊</span>
            <p className="font-bold text-xl mt-2">Registrar Humor</p>
        </Link>
         <Link to="/log-habits" className="bg-sky-500 text-white p-6 rounded-xl shadow-lg flex flex-col items-center justify-center hover:bg-sky-600 transition-all">
            <span className="text-4xl">🏃‍♂️</span>
            <p className="font-bold text-xl mt-2">Registrar Hábitos</p>
        </Link>
      </div>
      
      <Card title="Evolução do Humor (Últimos 7 dias)">
        <div style={{ width: '100%', height: 300 }}>
             <ResponsiveContainer>
                <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
                    <XAxis dataKey="name" className="fill-slate-600 dark:fill-slate-400"/>
                    <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tickFormatter={(val) => [Mood.Irritado, Mood.Triste, Mood.Ansioso, Mood.Calmo, Mood.Feliz][val-1]} className="fill-slate-600 dark:fill-slate-400"/>
                    <Tooltip contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.8)', border: 'none', borderRadius: '0.5rem' }}/>
                    <Legend />
                    <Line type="monotone" dataKey="humor" stroke="#2dd4bf" strokeWidth={2} activeDot={{ r: 8 }} />
                </LineChart>
            </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
