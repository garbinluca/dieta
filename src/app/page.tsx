'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Recipe } from '@/types/recipe';
import recipes from '@/data/recipes.json';
import { useAuth } from '@/contexts/AuthContext';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const { user, loading, signOut } = useAuth();
  const router = useRouter();
  const recipeList: Recipe[] = recipes;

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [loading, user, router]);

  const filteredRecipes = recipeList.filter(recipe => {
    const searchLower = searchTerm.toLowerCase();
    const nameMatch = recipe.name.toLowerCase().includes(searchLower);
    const ingredientMatch = recipe.ingredients.some(ingredient =>
      ingredient.toLowerCase().includes(searchLower)
    );
    return nameMatch || ingredientMatch;
  });

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex justify-center items-center h-64">
            <div className="text-gray-500 text-lg">Caricamento...</div>
          </div>
        </div>
      </div>
    );
  }

  // Don't render anything if not authenticated (will redirect)
  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Ricettario</h1>
          <div className="flex items-center gap-4">
            <Link
              href="/add-recipe"
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
            >
              Aggiungi Ricetta
            </Link>
            <button
              onClick={signOut}
              className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 font-medium"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="mb-6">
          <input
            type="text"
            placeholder="Cerca ricette per nome o ingredienti..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="grid gap-4 grid-cols-1">
          {filteredRecipes.map((recipe, index) => (
            <Link
              key={recipe.id}
              href={`/recipe/${recipe.id}`}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-3 hover:text-blue-600">
                {recipe.name}
              </h2>
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span className="bg-gray-100 px-3 py-1 rounded-full">
                  {recipe.type}
                </span>
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {recipe.time}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
