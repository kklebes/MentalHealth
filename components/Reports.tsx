
import React, { useContext } from 'react';
import { AppContext } from '../App';
import { Mood } from '../types';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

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

const Reports = () => {
  const context = useContext(AppContext);

  if (!context) {
    return <div>Carregando...</div>;
  }

  const { moodEntries, habitEntries } = context;

  const moodChartData = moodEntries
    .sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(entry => ({
      name: new Date(entry.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit'}),
      humor: moodToNumber(entry.mood)
    }));

   const habitChartData = habitEntries
    .sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(entry => ({
        name: new Date(entry.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit'}),
        Sono: entry.sleep,
        Exercício: entry.exercise,
        Hidratação: entry.hydration,
        Meditação: entry.meditation,
    }));

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100">Seus Relatórios</h1>

      <Card title="Tendência de Humor Completa">
        <div style={{ width: '100%', height: 300 }}>
             <ResponsiveContainer>
                <LineChart data={moodChartData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
                    <XAxis dataKey="name" className="fill-slate-600 dark:fill-slate-400"/>
                    <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tickFormatter={(val) => [Mood.Irritado, Mood.Triste, Mood.Ansioso, Mood.Calmo, Mood.Feliz][val-1]} className="fill-slate-600 dark:fill-slate-400"/>
                    <Tooltip contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.8)', border: 'none', borderRadius: '0.5rem' }}/>
                    <Legend />
                    <Line type="monotone" dataKey="humor" name="Nível de Humor" stroke="#2dd4bf" strokeWidth={2} />
                </LineChart>
            </ResponsiveContainer>
        </div>
      </Card>

      <Card title="Consistência de Hábitos">
        <div style={{ width: '100%', height: 300 }}>
             <ResponsiveContainer>
                <BarChart data={habitChartData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
                    <XAxis dataKey="name" className="fill-slate-600 dark:fill-slate-400"/>
                    <YAxis className="fill-slate-600 dark:fill-slate-400"/>
                    <Tooltip contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.8)', border: 'none', borderRadius: '0.5rem' }}/>
                    <Legend />
                    <Bar dataKey="Sono" fill="#2dd4bf" name="Sono (horas)" />
                    <Bar dataKey="Exercício" fill="#38bdf8" name="Exercício (min)" />
                </BarChart>
            </ResponsiveContainer>
        </div>
      </Card>
      
      <div className="text-center mt-8">
        <button 
            className="bg-slate-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-slate-700 transition-colors"
            onClick={() => alert('Funcionalidade de exportação para PDF em desenvolvimento.')}
        >
            Exportar Relatório em PDF
        </button>
      </div>

    </div>
  );
};

export default Reports;
