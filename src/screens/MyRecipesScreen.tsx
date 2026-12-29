import AtomButton from "@/components/atoms/AtomButton"
import MoleculeSegments from "@/components/molecules/MoleculeSegments"
import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import OrganismRecipeList from "@/components/organisms/OrganismRecipeList"
import AppLayout from "@/components/templates/AppLayout"
import { useCatalogue } from "@/hooks/useCatalogue"
import { useFavoriteIds, useMyRecipes } from "@/hooks/useUserData"
import { spacing } from "@/theme/theme"
import type { Recipe } from "@/types"
import { router } from "expo-router"
import { useMemo, useState } from "react"
import { StyleSheet, View } from "react-native"

type Segment = "favorites" | "mine"

// Onglet Mes recettes : favoris et recettes créées par l'utilisateur
function MyRecipesScreen() {
    const [segment, setSegment] = useState<Segment>("favorites")
    const { catalogue, status, error, loadCatalogue } = useCatalogue()
    const myRecipes = useMyRecipes()
    const favoriteIds = useFavoriteIds()

    // Le store des favoris contient seulement des ids : on retrouve ici les recettes complètes
    const favorites = useMemo(
        () => [...myRecipes, ...catalogue].filter((recipe) => favoriteIds.includes(recipe.id)),
        [catalogue, favoriteIds, myRecipes],
    )

    const onPressRecipe = (recipe: Recipe) => {
        router.push({ pathname: "/my-recipes/recipe/[id]", params: { id: recipe.id } })
    }

    // Les recettes personnelles sont déjà dans le store ; les favoris attendent le catalogue
    const renderContent = () => {
        if (segment === "mine") {
            return <OrganismRecipeList
                recipes={myRecipes}
                emptyText="Tu n'as pas encore créé de recette."
                onPressRecipe={onPressRecipe}
            />
        }
        if (status === "error") return <MoleculeStateMessage type="error" text={error} onAction={loadCatalogue} />
        if (status !== "success") return <MoleculeStateMessage type="loading" text="Chargement des favoris…" />
        return <OrganismRecipeList
            recipes={favorites}
            emptyText="Aucun favori. Appuie sur le cœur d'une recette pour l'ajouter ici."
            onPressRecipe={onPressRecipe}
        />
    }

    return <AppLayout title="Mes recettes" showProfile behavior="fixed">
        <View style={styles.top}>
            <MoleculeSegments
                options={[{ value: "favorites", label: "Favoris" }, { value: "mine", label: "Créées par moi" }]}
                selected={segment}
                onChange={setSegment}
            />
            <AtomButton text="Nouvelle recette" icon="add" onPress={() => router.push("/my-recipes/form")} />
        </View>
        {renderContent()}
    </AppLayout>
}

const styles = StyleSheet.create({
    top: { gap: spacing.md, paddingBottom: spacing.lg },
})

export default MyRecipesScreen
