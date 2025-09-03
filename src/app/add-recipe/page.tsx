'use client';

import Link from 'next/link';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Recipe } from '@/types/recipe';
import recipes from '@/data/recipes.json';
import WysiwygEditor from '@/components/WysiwygEditor';
import { useAuth } from '@/contexts/AuthContext';

// Separate component that uses useSearchParams
function AddRecipeForm() {
	const searchParams = useSearchParams();
	const editId = searchParams.get('id');
	const [name, setName] = useState('');
	const [type, setType] = useState('');
	const [time, setTime] = useState('');
	const [description, setDescription] = useState('');
	const [ingredients, setIngredients] = useState<string[]>(['']);
	const [isEditing, setIsEditing] = useState(false);

	// Load existing recipe data when editing
	useEffect(() => {
		if (editId) {
			const existingRecipe = recipes.find(r => r.id === parseInt(editId));
			if (existingRecipe) {
				setName(existingRecipe.name);
				setType(existingRecipe.type);
				setTime(existingRecipe.time);
				setDescription(existingRecipe.description);
				setIngredients(existingRecipe.ingredients.length > 0 ? existingRecipe.ingredients : ['']);
				setIsEditing(true);
			}
		}
	}, [editId]);

	const addIngredient = () => {
		setIngredients([...ingredients, '']);
	};

	const removeIngredient = (index: number) => {
		if (ingredients.length > 1) {
			setIngredients(ingredients.filter((_, i) => i !== index));
		}
	};

	const updateIngredient = (index: number, value: string) => {
		const updatedIngredients = ingredients.map((ingredient, i) =>
			i === index ? value : ingredient
		);
		setIngredients(updatedIngredients);
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!name.trim()) {
			alert('Il nome è obbligatorio');
			return;
		}

		const filteredIngredients = ingredients.filter(ingredient => ingredient.trim() !== '');

		const recipeData: Recipe = {
			id: isEditing ? parseInt(editId!) : Math.max(...recipes.map(r => r.id)) + 1,
			name: name.trim(),
			type: type || 'other',
			time: time || '00:00',
			description: description.trim() || '',
			ingredients: filteredIngredients
		};

		try {
			const response = await fetch('/api/recipes', {
				method: isEditing ? 'PUT' : 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(recipeData),
			});

			if (response.ok) {
				alert(isEditing ? 'Ricetta aggiornata con successo!' : 'Ricetta aggiunta con successo!');
				if (!isEditing) {
					// Reset form only for new recipes
					setName('');
					setType('');
					setTime('');
					setDescription('');
					setIngredients(['']);
				}
			} else {
				alert(isEditing ? 'Errore nell\'aggiornamento della ricetta' : 'Errore nell\'aggiunta della ricetta');
			}
		} catch {
			alert(isEditing ? 'Errore nell\'aggiornamento della ricetta' : 'Errore nell\'aggiunta della ricetta');
		}
	};

	return (
		<div className="bg-white rounded-lg shadow-md p-8">
			<h1 className="text-3xl font-bold text-gray-900 mb-8">
				{isEditing ? 'Modifica Ricetta' : 'Aggiungi Nuova Ricetta'}
			</h1>

			<form onSubmit={handleSubmit} className="space-y-6">
				<div>
					<label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
						Nome *
					</label>
					<input
						type="text"
						id="name"
						value={name}
						onChange={(e) => setName(e.target.value)}
						required
						className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
						placeholder="Inserisci il nome della ricetta"
					/>
				</div>

				<div>
					<label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
						Tipo
					</label>
					<input
						type="text"
						id="type"
						value={type}
						onChange={(e) => setType(e.target.value)}
						className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
						placeholder="es. vegetariano, vegano, carne"
					/>
				</div>

				<div>
					<label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">
						Tempo di Cottura
					</label>
					<input
						type="text"
						id="time"
						value={time}
						onChange={(e) => setTime(e.target.value)}
						className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
						placeholder="es. 00:30"
					/>
				</div>

				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Ingredienti
					</label>
					<div className="space-y-2">
						{ingredients.map((ingredient, index) => (
							<div key={index} className="flex gap-2">
								<input
									type="text"
									value={ingredient}
									onChange={(e) => updateIngredient(index, e.target.value)}
									className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
									placeholder="Inserisci ingrediente"
								/>
								<button
									type="button"
									onClick={() => removeIngredient(index)}
									disabled={ingredients.length === 1}
									className="px-3 py-1.5 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
								>
									Rimuovi
								</button>
							</div>
						))}
					</div>
					<button
						type="button"
						onClick={addIngredient}
						className="mt-2 px-3 py-1.5 text-sm bg-green-500 text-white rounded-lg hover:bg-green-600"
					>
						Aggiungi Ingrediente
					</button>
				</div>

				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Descrizione
					</label>
					<WysiwygEditor
						value={description}
						onChange={setDescription}
						placeholder="Inserisci la descrizione della ricetta con formattazione..."
					/>
				</div>

				<div className="flex gap-4">
					<button
						type="submit"
						className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
					>
						{isEditing ? 'Aggiorna Ricetta' : 'Aggiungi Ricetta'}
					</button>
					<Link
						href="/"
						className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 font-medium inline-block text-center"
					>
						Annulla
					</Link>
				</div>
			</form>
		</div>
	);
}

// Loading fallback component
function LoadingForm() {
	return (
		<div className="bg-white rounded-lg shadow-md p-8">
			<div className="animate-pulse">
				<div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
				<div className="space-y-6">
					<div className="h-4 bg-gray-200 rounded w-1/4"></div>
					<div className="h-10 bg-gray-200 rounded"></div>
					<div className="h-4 bg-gray-200 rounded w-1/4"></div>
					<div className="h-10 bg-gray-200 rounded"></div>
				</div>
			</div>
		</div>
	);
}

// Main page component
export default function AddRecipe() {
	const { user, loading } = useAuth();
	const router = useRouter();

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

	return (
		<div className="min-h-screen bg-gray-50 py-8">
			<div className="max-w-4xl mx-auto px-4">
				<Link href="/" className="text-blue-600 hover:underline mb-6 inline-block">
					← Torna alle ricette
				</Link>

				<Suspense fallback={<LoadingForm />}>
					<AddRecipeForm />
				</Suspense>
			</div>
		</div>
	);
}
