import { categoryInfo, difficultyLabel } from "@/constants/categories"
import type { Category, Difficulty, Ingredient, Recipe } from "@/types"

// Une garde de type vérifie une valeur inconnue à l'exécution
// et indique à TypeScript son vrai type

function isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null
}

export function isCategory(value: unknown): value is Category {
    return typeof value === "string" && value in categoryInfo
}

export function isDifficulty(value: unknown): value is Difficulty {
    return typeof value === "string" && value in difficultyLabel
}

export function isIngredient(value: unknown): value is Ingredient {
    return isObject(value)
        && typeof value.name === "string"
        && typeof value.quantity === "number"
        && typeof value.unit === "string"
}

// Vérifie tous les champs d'une recette lue dans le fichier JSON
export function isRecipe(value: unknown): value is Recipe {
    return isObject(value)
        && typeof value.id === "string"
        && typeof value.title === "string"
        && isCategory(value.category)
        && isDifficulty(value.difficulty)
        && typeof value.durationMin === "number"
        && typeof value.servings === "number"
        && typeof value.image === "string"
        && Array.isArray(value.ingredients)
        && value.ingredients.every(isIngredient)
        && Array.isArray(value.steps)
        && value.steps.every((step) => typeof step === "string")
}
