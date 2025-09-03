import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { Recipe } from '@/types/recipe';

const recipesFilePath = path.join(process.cwd(), 'src/data/recipes.json');

export async function POST(request: NextRequest) {
  try {
    const newRecipe: Recipe = await request.json();
    
    // Read current recipes
    const recipesData = fs.readFileSync(recipesFilePath, 'utf8');
    const recipes: Recipe[] = JSON.parse(recipesData);
    
    // Add new recipe
    recipes.push(newRecipe);
    
    // Write back to file
    fs.writeFileSync(recipesFilePath, JSON.stringify(recipes, null, 2));
    
    return NextResponse.json({ success: true, recipe: newRecipe });
  } catch (error) {
    console.error('Error saving recipe:', error);
    return NextResponse.json({ error: 'Failed to save recipe' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const updatedRecipe: Recipe = await request.json();
    
    // Read current recipes
    const recipesData = fs.readFileSync(recipesFilePath, 'utf8');
    const recipes: Recipe[] = JSON.parse(recipesData);
    
    // Find and update the recipe
    const recipeIndex = recipes.findIndex(r => r.id === updatedRecipe.id);
    if (recipeIndex === -1) {
      return NextResponse.json({ error: 'Recipe not found' }, { status: 404 });
    }
    
    recipes[recipeIndex] = updatedRecipe;
    
    // Write back to file
    fs.writeFileSync(recipesFilePath, JSON.stringify(recipes, null, 2));
    
    return NextResponse.json({ success: true, recipe: updatedRecipe });
  } catch (error) {
    console.error('Error updating recipe:', error);
    return NextResponse.json({ error: 'Failed to update recipe' }, { status: 500 });
  }
}