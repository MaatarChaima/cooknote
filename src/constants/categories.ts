import type { Category, Difficulty } from "@/types"
import type { Ionicons } from "@expo/vector-icons"
import type { ComponentProps } from "react"

export type IconName = ComponentProps<typeof Ionicons>["name"]

// Record oblige à décrire TOUTES les catégories :
// si on ajoute une catégorie dans types/index.ts, TypeScript signale une erreur ici
export const categoryInfo: Record<Category, { label: string, icon: IconName, color: string }> = {
    "entree": { label: "Entrées", icon: "leaf", color: "#4C9A5F" },
    "plat": { label: "Plats", icon: "restaurant", color: "#D9603B" },
    "dessert": { label: "Desserts", icon: "ice-cream", color: "#C2528B" },
    "petit-dejeuner": { label: "Petit-déjeuner", icon: "cafe", color: "#B7791F" },
    "snack": { label: "Snacks", icon: "fast-food", color: "#4A7BC8" },
}

export const difficultyLabel: Record<Difficulty, string> = {
    facile: "Facile",
    moyen: "Moyen",
    difficile: "Difficile",
}

// Listes utilisées pour afficher les grilles et les filtres
export const categories = Object.keys(categoryInfo) as Category[]
export const difficulties = Object.keys(difficultyLabel) as Difficulty[]
