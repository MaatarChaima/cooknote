import data from "@/assets/data/recipes.json"
import type { Category, Recipe } from "@/types"
import { isRecipe } from "@/utils/guards"

// ===== Couche d'accès aux données : le SEUL fichier qui lit recipes.json =====

// Erreur typée : permet de distinguer « recette inconnue » des autres erreurs
export class RecipeNotFoundError extends Error {
    constructor(id: string) {
        super(`Aucune recette ne correspond à l'identifiant « ${id} ».`)
        this.name = "RecipeNotFoundError"
    }
}

// Le JSON est considéré comme inconnu, puis vérifié avec la garde de type
const rawRecipes: unknown[] = data
const recipes: Recipe[] = rawRecipes.filter(isRecipe)

// ----- Mode développement « Simuler des erreurs » -----
let simulateErrors = false
let requestCount = 0

export function setSimulateErrors(enabled: boolean): void {
    simulateErrors = enabled
    requestCount = 0
}

// Attend entre 300 et 800 ms, comme une vraie source de données
function wait(): Promise<void> {
    const delay = 300 + Math.random() * 500
    return new Promise((resolve) => setTimeout(resolve, delay))
}

// Toutes les fonctions passent par request : délai, puis erreur simulée 1 fois sur 3
async function request(): Promise<Recipe[]> {
    await wait()
    requestCount += 1
    if (simulateErrors && requestCount % 3 === 0) {
        throw new Error("Impossible de charger les recettes (erreur simulée).")
    }
    return recipes
}

// Enlève les majuscules et les accents pour faciliter la recherche
function normalize(text: string): string {
    return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim()
}

// ----- Fonctions publiques du repository -----

export async function getAll(): Promise<Recipe[]> {
    return request()
}

export async function getById(id: string): Promise<Recipe> {
    const all = await request()
    const recipe = all.find((item) => item.id === id)
    if (!recipe) throw new RecipeNotFoundError(id)
    return recipe
}

export async function getByCategory(category: Category): Promise<Recipe[]> {
    const all = await request()
    return all.filter((recipe) => recipe.category === category)
}

// Cherche le texte dans le titre et dans les ingrédients
export async function search(text: string): Promise<Recipe[]> {
    const all = await request()
    const query = normalize(text)
    return all.filter((recipe) =>
        normalize(recipe.title).includes(query)
        || recipe.ingredients.some((ingredient) => normalize(ingredient.name).includes(query))
    )
}

export async function getRandom(): Promise<Recipe> {
    const all = await request()
    const recipe = all[Math.floor(Math.random() * all.length)]
    if (!recipe) throw new Error("Le catalogue est vide.")
    return recipe
}
