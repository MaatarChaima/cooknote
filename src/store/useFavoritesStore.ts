import { createStorage } from "@/store/storage"
import { create } from "zustand"
import { persist } from "zustand/middleware"

type State = {
    // Ids des recettes favorites, rangés par utilisateur
    idsByUser: Record<string, string[]>
}

type Actions = {
    toggleFavorite: (userId: string, recipeId: string) => void
    removeFavorite: (userId: string, recipeId: string) => void
    deleteUserData: (userId: string) => void
}

export const useFavoritesStore = create<State & Actions>()(
    persist(
        (set, get) => ({
            idsByUser: {},

            // Ajoute la recette aux favoris, ou la retire si elle y est déjà
            toggleFavorite: (userId, recipeId) => {
                const ids = get().idsByUser[userId] ?? []
                const updated = ids.includes(recipeId)
                    ? ids.filter((id) => id !== recipeId)
                    : [...ids, recipeId]
                set((state) => ({ idsByUser: { ...state.idsByUser, [userId]: updated } }))
            },

            // Utilisée quand une recette personnelle est supprimée
            removeFavorite: (userId, recipeId) => {
                const ids = get().idsByUser[userId] ?? []
                const updated = ids.filter((id) => id !== recipeId)
                set((state) => ({ idsByUser: { ...state.idsByUser, [userId]: updated } }))
            },

            deleteUserData: (userId) => set((state) => ({
                idsByUser: { ...state.idsByUser, [userId]: [] },
            })),
        }),
        { name: "favorites", storage: createStorage() },
    ),
)
