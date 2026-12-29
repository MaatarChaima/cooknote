import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import OrganismRecipeList from "@/components/organisms/OrganismRecipeList"
import AppLayout from "@/components/templates/AppLayout"
import { categoryInfo } from "@/constants/categories"
import { useAsync } from "@/hooks/useAsync"
import { useRecipesStore } from "@/store/useRecipesStore"
import type { Category } from "@/types"
import { router, useLocalSearchParams } from "expo-router"
import { useCallback } from "react"

// Liste des recettes d'une catégorie
function CategoryScreen() {
    const { category } = useLocalSearchParams<{ category: Category }>()
    const fetchCategory = useRecipesStore((state) => state.fetchCategory)

    const load = useCallback(() => fetchCategory(category), [category, fetchCategory])
    const { state, retry } = useAsync(load)

    return <AppLayout title={categoryInfo[category].label} showBack showProfile behavior="fixed">
        {state.status === "loading" ? <MoleculeStateMessage type="loading" text="Chargement des recettes…" /> : null}
        {state.status === "error" ? <MoleculeStateMessage type="error" text={state.error} onAction={retry} /> : null}
        {state.status === "success" ? <OrganismRecipeList
            recipes={state.data}
            emptyText="Aucune recette dans cette catégorie."
            onPressRecipe={(recipe) => router.push({
                pathname: "/discover/recipe/[id]",
                params: { id: recipe.id },
            })}
        /> : null}
    </AppLayout>
}

export default CategoryScreen
