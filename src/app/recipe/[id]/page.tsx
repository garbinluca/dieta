'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import { Recipe } from '@/types/recipe';
import recipes from '@/data/recipes.json';
import { useAuth } from '@/contexts/AuthContext';

export default function RecipeDetail() {
  const params = useParams();
  const router = useRouter();
  const { user, loading } = useAuth();
  const id = parseInt(params.id as string);
  const recipeList: Recipe[] = recipes;
  const recipe = recipeList.find(r => r.id === id);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [loading, user, router]);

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

  if (!recipe) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <Link href="/" className="text-blue-600 hover:underline mb-4 inline-block">
            ← Torna alle ricette
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Ricetta non trovata</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <Link href="/" className="text-blue-600 hover:underline mb-6 inline-block">
          ← Torna alle ricette
        </Link>

        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="mb-6">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-3xl font-bold text-gray-900">{recipe.name}</h1>
              <Link
                href={`/add-recipe?id=${recipe.id}`}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
              >
                Edit Recipe
              </Link>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className="bg-gray-100 px-3 py-1 rounded-full text-gray-700">
                {recipe.type}
              </span>
              <span className="flex items-center text-gray-600">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {recipe.time}
              </span>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Ingredients</h2>
            <ul className="space-y-2">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  <span className="text-gray-700">{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Description</h2>
            <div
              className="prose prose-gray max-w-none text-gray-700 [&_ul]:list-disc [&_ul]:ml-6 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:ml-6 [&_ol]:mb-4 [&_li]:mb-1 [&_p]:mb-4 [&_strong]:font-bold"
              dangerouslySetInnerHTML={{ __html: recipe.description }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
