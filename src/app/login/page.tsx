'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert('Email e password sono obbligatori');
      return;
    }

    setLoading(true);

    try {
      let result;

      if (isSignUp) {
        // Sign up new user
        result = await supabase.auth.signUp({
          email: email.trim(),
          password: password.trim(),
        });

        if (result.error) {
          alert(`Errore nella registrazione: ${result.error.message}`);
        } else if (result.data.user) {
          if (result.data.user.email_confirmed_at) {
            alert('Registrazione completata! Effettua il login.');
            setIsSignUp(false);
          } else {
            alert('Controlla la tua email per confermare la registrazione.');
          }
        }
      } else {
        // Sign in existing user
        result = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password: password.trim(),
        });

        if (result.error) {
          alert(`Errore nel login: ${result.error.message}`);
        } else if (result.data.user) {
          router.push('/');
        }
      }
    } catch (error) {
      alert('Errore di connessione. Riprova più tardi.');
      console.error('Auth error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
            {isSignUp ? 'Crea un account' : 'Accedi al tuo account'}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
	          {isSignUp && (
		          <button
			          type="button"
			          onClick={() => setIsSignUp(!isSignUp)}
			          className="font-medium text-blue-600 hover:text-blue-500"
		          >
			          Accedi
		          </button>
	          )}
          </p>
        </div>
	      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
		      <div className="space-y-4">
			      <div>
				      <label htmlFor="email" className="block text-sm font-medium text-gray-700">
					      Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Inserisci la tua email"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Inserisci la tua password"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? 'Caricamento...' : (isSignUp ? 'Registrati' : 'Accedi')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
