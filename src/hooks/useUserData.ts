import { useCurrentUserId } from "@/hooks/useCurrentUser"
import { useFavoritesStore } from "@/store/useFavoritesStore"
import { useJournalStore } from "@/store/useJournalStore"
import { useRecipesStore } from "@/store/useRecipesStore"
import { useShoppingStore } from "@/store/useShoppingStore"
import type { JournalEntry, Recipe, ShoppingItem } from "@/types"

// Chaque hook lit seulement les données de l'utilisateur connecté.
// Les listes vides sont des constantes : un nouveau [] à chaque lecture
// ferait croire à Zustand que l'état a changé
const NO_IDS: string[] = []
const NO_RECIPES: Recipe[] = []
const NO_ITEMS: ShoppingItem[] = []
const NO_ENTRIES: JournalEntry[] = []

export function useFavoriteIds(): string[] {
    const userId = useCurrentUserId()
    return useFavoritesStore((state) => state.idsByUser[userId] ?? NO_IDS)
}

export function useMyRecipes(): Recipe[] {
    const userId = useCurrentUserId()
    return useRecipesStore((state) => state.recipesByUser[userId] ?? NO_RECIPES)
}

export function useShoppingItems(): ShoppingItem[] {
    const userId = useCurrentUserId()
    return useShoppingStore((state) => state.itemsByUser[userId] ?? NO_ITEMS)
}

export function useJournalEntries(): JournalEntry[] {
    const userId = useCurrentUserId()
    return useJournalStore((state) => state.entriesByUser[userId] ?? NO_ENTRIES)
}
