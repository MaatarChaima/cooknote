import * as recipeRepository from "@/repositories/recipeRepository"
import { createStorage } from "@/store/storage"
import type { Category, Recipe, RecipeInput, Status } from "@/types"
import { getErrorMessage } from "@/utils/errors"
import { deletePhoto } from "@/utils/photos"
import { randomUUID } from "expo-crypto"
import { create } from "zustand"
import { persist } from "zustand/middleware"

type State = {
    // Catalogue fourni avec l'app
    catalogue: Recipe[]
    status: Status
    error: string
    // Recette du jour
    daily: Recipe | null
    dailyStatus: Status
    // Recettes personnelles, rangées par utilisateur : { idUtilisateur: recettes }
    recipesByUser: Record<string, Recipe[]>
}

type Actions = {
    loadCatalogue: () => Promise<void>
    drawDaily: () => Promise<void>
    fetchRecipe: (id: string) => Promise<Recipe>
    fetchCategory: (category: Category) => Promise<Recipe[]>
    searchRecipes: (text: string) => Promise<Recipe[]>
    createRecipe: (userId: string, input: RecipeInput) => Recipe
    updateRecipe: (userId: string, recipe: Recipe) => void
    deleteRecipe: (userId: string, recipeId: string) => void
    deleteUserData: (userId: string) => void
}

export const useRecipesStore = create<State & Actions>()(
    persist(
        (set, get) => ({
            catalogue: [],
            status: "idle",
            error: "",
            daily: null,
            dailyStatus: "idle",
            recipesByUser: {},

            // Charge le catalogue et la recette du jour en parallèle.
            // Appelée aussi par le bouton Réessayer
            loadCatalogue: async () => {
                set({ status: "loading", error: "" })
                try {
                    const [catalogue, daily] = await Promise.all([
                        recipeRepository.getAll(),
                        recipeRepository.getRandom(),
                    ])
                    set({ catalogue, daily, status: "success", dailyStatus: "success" })
                } catch (error) {
                    set({ status: "error", error: getErrorMessage(error) })
                }
            },

            // Tire une autre recette du jour
            drawDaily: async () => {
                set({ dailyStatus: "loading" })
                try {
                    set({ daily: await recipeRepository.getRandom(), dailyStatus: "success" })
                } catch {
                    set({ dailyStatus: "error" })
                }
            },

            // ----- Lectures : les écrans passent par le store, qui appelle le repository -----
            fetchRecipe: (id) => recipeRepository.getById(id),
            fetchCategory: (category) => recipeRepository.getByCategory(category),
            searchRecipes: (text) => recipeRepository.search(text),

            // ----- Recettes personnelles (créer, modifier, supprimer) -----
            createRecipe: (userId, input) => {
                const recipe: Recipe = { ...input, id: `u-${randomUUID()}` }
                const recipes = get().recipesByUser[userId] ?? []
                set((state) => ({ recipesByUser: { ...state.recipesByUser, [userId]: [recipe, ...recipes] } }))
                return recipe
            },

            updateRecipe: (userId, recipe) => {
                const recipes = get().recipesByUser[userId] ?? []
                // Si la photo a changé, l'ancienne est supprimée du téléphone
                const previous = recipes.find((item) => item.id === recipe.id)
                if (previous && previous.image !== recipe.image) deletePhoto(previous.image)

                const updated = recipes.map((item) => item.id === recipe.id ? recipe : item)
                set((state) => ({ recipesByUser: { ...state.recipesByUser, [userId]: updated } }))
            },

            deleteRecipe: (userId, recipeId) => {
                const recipes = get().recipesByUser[userId] ?? []
                const deleted = recipes.find((item) => item.id === recipeId)
                if (deleted) deletePhoto(deleted.image)

                const remaining = recipes.filter((item) => item.id !== recipeId)
                set((state) => ({ recipesByUser: { ...state.recipesByUser, [userId]: remaining } }))
            },

            // Suppression du compte : on efface les photos puis les recettes
            deleteUserData: (userId) => {
                get().recipesByUser[userId]?.forEach((recipe) => deletePhoto(recipe.image))
                set((state) => ({ recipesByUser: { ...state.recipesByUser, [userId]: [] } }))
            },
        }),
        {
            name: "recipes",
            storage: createStorage(),
            // Le catalogue vient du JSON : seules les recettes personnelles sont enregistrées
            partialize: (state) => ({ recipesByUser: state.recipesByUser }),
        },
    ),
)
