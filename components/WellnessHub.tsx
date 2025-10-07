
import React, { useState, useContext, useCallback } from 'react';
import { AppContext } from '../App';
import { getWellnessSuggestion } from '../services/geminiService';

const WellnessHub = () => {
  const context = useContext(AppContext);
  const [suggestion, setSuggestion] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetSuggestion = useCallback(async () => {
    if (!context) return;

    setIsLoading(true);
    setError(null);
    setSuggestion('');
    try {
      const result = await getWellnessSuggestion(context.moodEntries, context.habitEntries);
      setSuggestion(result);
    } catch (err) {
      setError('Ocorreu um erro ao buscar sua sugestão. Tente novamente.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [context]);

  return (
    <div className="max-w-3xl mx-auto text-center">
      <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Central de Bem-Estar</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8">Receba uma sugestão personalizada para melhorar seu dia.</p>
        
        <button
          onClick={handleGetSuggestion}
          disabled={isLoading}
          className="bg-violet-500 text-white font-bold py-3 px-8 rounded-full hover:bg-violet-600 disabled:bg-slate-400 transition-transform transform hover:scale-105"
        >
          {isLoading ? 'Gerando...' : 'Obter Sugestão do Dia'}
        </button>

        {isLoading && <Spinner />}

        {error && <p className="mt-6 text-red-500">{error}</p>}
        
        {suggestion && (
          <div className="mt-8 text-left p-6 bg-slate-100 dark:bg-slate-700 rounded-lg border-l-4 border-violet-500">
             <div className="prose prose-lg dark:prose-invert" dangerouslySetInnerHTML={{ __html: suggestion.replace(/\n/g, '<br />') }} />
          </div>
        )}
      </div>
    </div>
  );
};

const Spinner = () => (
    <div className="flex justify-center items-center mt-6">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-violet-500"></div>
    </div>
);

export default WellnessHub;
