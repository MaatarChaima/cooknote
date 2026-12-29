import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import OrganismRecipeList from "@/components/organisms/OrganismRecipeList"
import { useAsync } from "@/hooks/useAsync"
import { useRecipesStore } from "@/store/useRecipesStore"
import type { Difficulty, Recipe } from "@/types"
import { useCallback, useMemo } from "react"

type OrganismSearchResultsProps = {
    text: string
    difficulty: Difficulty | null
    maxDuration: number | null
    onPressRecipe: (recipe: Recipe) => void
}

// Résultats de la recherche : le texte est cherché par le repository,
// puis les filtres difficulté et durée sont appliqués ici
function OrganismSearchResults(props: OrganismSearchResultsProps) {
    const { text, difficulty, maxDuration, onPressRecipe } = props
    const searchRecipes = useRecipesStore((state) => state.searchRecipes)

    // useCallback : la recherche repart seulement quand le texte change
    const load = useCallback(() => searchRecipes(text), [searchRecipes, text])
    const { state, retry } = useAsync(load)

    // useMemo : le filtre est recalculé seulement si les résultats ou les filtres changent
    const recipes = useMemo(() => {
        if (state.status !== "success") return []
        return state.data.filter((recipe) =>
            (difficulty === null || recipe.difficulty === difficulty)
            && (maxDuration === null || recipe.durationMin <= maxDuration)
        )
    }, [state, difficulty, maxDuration])

    if (state.status === "loading") return <MoleculeStateMessage type="loading" text="Recherche en cours…" />
    if (state.status === "error") return <MoleculeStateMessage type="error" text={state.error} onAction={retry} />
    return <OrganismRecipeList
        recipes={recipes}
        emptyText="Aucune recette ne correspond à ta recherche."
        onPressRecipe={onPressRecipe}
    />
}

export default OrganismSearchResults
