import { createStorage } from "@/store/storage"
import type { Recipe, ShoppingItem } from "@/types"
import { scaleQuantity } from "@/utils/scaleQuantity"
import { randomUUID } from "expo-crypto"
import { create } from "zustand"
import { persist } from "zustand/middleware"

type State = {
    // Articles à acheter, rangés par utilisateur
    itemsByUser: Record<string, ShoppingItem[]>
}

type Actions = {
    addRecipe: (userId: string, recipe: Recipe, servings: number) => void
    setChecked: (userId: string, itemIds: string[], checked: boolean) => void
    removeChecked: (userId: string) => void
    clear: (userId: string) => void
}

export const useShoppingStore = create<State & Actions>()(
    persist(
        (set, get) => ({
            itemsByUser: {},

            // Ajoute les ingrédients d'une recette, recalculés pour le nombre de personnes.
            // Si la recette est déjà dans la liste, ses anciens articles sont remplacés
            addRecipe: (userId, recipe, servings) => {
                const others = (get().itemsByUser[userId] ?? []).filter((item) => item.recipeId !== recipe.id)
                const newItems: ShoppingItem[] = recipe.ingredients.map((ingredient) => ({
                    ...ingredient,
                    id: randomUUID(),
                    recipeId: recipe.id,
                    recipeTitle: recipe.title,
                    quantity: scaleQuantity(ingredient.quantity, recipe.servings, servings),
                    checked: false,
                }))
                set((state) => ({ itemsByUser: { ...state.itemsByUser, [userId]: [...others, ...newItems] } }))
            },

            // Coche ou décoche un ou plusieurs articles
            setChecked: (userId, itemIds, checked) => {
                const items = get().itemsByUser[userId] ?? []
                const updated = items.map((item) => itemIds.includes(item.id) ? { ...item, checked } : item)
                set((state) => ({ itemsByUser: { ...state.itemsByUser, [userId]: updated } }))
            },

            removeChecked: (userId) => {
                const items = get().itemsByUser[userId] ?? []
                const remaining = items.filter((item) => !item.checked)
                set((state) => ({ itemsByUser: { ...state.itemsByUser, [userId]: remaining } }))
            },

            clear: (userId) => set((state) => ({
                itemsByUser: { ...state.itemsByUser, [userId]: [] },
            })),
        }),
        { name: "shopping", storage: createStorage() },
    ),
)

// Sélecteur dérivé : le compteur est calculé, il n'est jamais enregistré
export function selectShoppingCounter(userId: string) {
    return (state: State) => {
        const items = state.itemsByUser[userId] ?? []
        return { bought: items.filter((item) => item.checked).length, total: items.length }
    }
}
