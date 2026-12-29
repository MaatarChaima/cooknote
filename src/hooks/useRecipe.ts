import { useAsync } from "@/hooks/useAsync"
import { useMyRecipes } from "@/hooks/useUserData"
import { useRecipesStore } from "@/store/useRecipesStore"
import { useCallback } from "react"

// Charge une recette par son id : d'abord parmi les recettes personnelles, sinon dans le catalogue
export function useRecipe(id: string) {
    const fetchRecipe = useRecipesStore((state) => state.fetchRecipe)
    const myRecipe = useMyRecipes().find((recipe) => recipe.id === id)

    // Une recette personnelle est déjà dans le store : pas besoin d'appeler le repository
    const load = useCallback(
        () => myRecipe ? Promise.resolve(myRecipe) : fetchRecipe(id),
        [fetchRecipe, id, myRecipe],
    )
    const { state, retry } = useAsync(load)

    return { state, retry, isMine: myRecipe !== undefined }
}
