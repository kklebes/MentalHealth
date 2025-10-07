
import React, { useState, useCallback } from 'react';
import { getEmpatheticResponse } from '../services/geminiService';

const VentingJournal = () => {
  const [ventText, setVentText] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ventText.trim()) return;

    setIsLoading(true);
    setError(null);
    setResponse('');
    try {
      const result = await getEmpatheticResponse(ventText);
      setResponse(result);
    } catch (err) {
      setError('Desculpe, ocorreu um erro. Por favor, tente novamente.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [ventText]);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-2 text-center">Espaço para Desabafar</h1>
        <p className="text-center text-slate-500 dark:text-slate-400 mb-8">
          Escreva o que está em sua mente. Este é um espaço seguro e sem julgamentos.
        </p>

        <form onSubmit={handleSubmit}>
          <textarea
            value={ventText}
            onChange={(e) => setVentText(e.target.value)}
            placeholder="Sinta-se à vontade para compartilhar seus sentimentos aqui..."
            className="w-full p-4 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
            rows={8}
            disabled={isLoading}
          ></textarea>
          <button
            type="submit"
            disabled={isLoading || !ventText.trim()}
            className="mt-4 w-full bg-teal-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-teal-600 disabled:bg-slate-400 transition-colors"
          >
            {isLoading ? 'Enviando...' : 'Receber Apoio'}
          </button>
        </form>

        {isLoading && <Spinner />}
        {error && <p className="mt-6 text-red-500 text-center">{error}</p>}
        
        {response && (
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">Uma palavra de apoio:</h2>
            <div className="p-6 bg-slate-100 dark:bg-slate-700 rounded-lg border-l-4 border-teal-500">
               <div className="prose dark:prose-invert" dangerouslySetInnerHTML={{ __html: response.replace(/\n/g, '<br />') }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Spinner = () => (
    <div className="flex justify-center items-center mt-6">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500"></div>
    </div>
);

export default VentingJournal;
