
import React from 'react';

interface LoginProps {
  onLoginSuccess: () => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd validate credentials here.
    onLoginSuccess();
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100 dark:bg-slate-900">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-2xl shadow-lg dark:bg-slate-800">
        <div className="text-center">
            <div className="inline-flex items-center justify-center text-3xl font-bold text-teal-600 dark:text-teal-400 mb-4">
                <BrainIcon />
                <span className="ml-2">MentalHealth</span>
            </div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Bem-vindo(a) de volta!</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Faça login para continuar sua jornada.</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="email-address" className="sr-only">Email</label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-slate-300 dark:border-slate-600 placeholder-slate-500 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-slate-200 rounded-t-md focus:outline-none focus:ring-teal-500 focus:border-teal-500 focus:z-10 sm:text-sm"
                placeholder="E-mail (ex: user@email.com)"
                defaultValue="user@email.com"
              />
            </div>
            <div>
              <label htmlFor="password-sr" className="sr-only">Senha</label>
              <input
                id="password-sr"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-slate-300 dark:border-slate-600 placeholder-slate-500 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-slate-200 rounded-b-md focus:outline-none focus:ring-teal-500 focus:border-teal-500 focus:z-10 sm:text-sm"
                placeholder="Senha (ex: 123456)"
                defaultValue="123456"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div/>
            <a href="#" className="font-medium text-teal-600 hover:text-teal-500">
              Esqueceu a senha?
            </a>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors"
            >
              Entrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const BrainIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 8h6m-3-4a3.123 3.123 0 013.123 3.123v0a3.123 3.123 0 01-3.123 3.123h-1.45a3.123 3.123 0 01-3.123-3.123v0A3.123 3.123 0 017.623 4h0M9 12h.01M15 12h.01M9 16h6m-6 4h6m-3-8a3 3 0 00-3 3v1a3 3 0 003 3h1a3 3 0 003-3v-1a3 3 0 00-3-3h-1z" /></svg>;

export default Login;
