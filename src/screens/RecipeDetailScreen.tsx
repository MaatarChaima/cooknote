import AtomButton from "@/components/atoms/AtomButton"
import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import OrganismRecipeDetail from "@/components/organisms/OrganismRecipeDetail"
import AppLayout from "@/components/templates/AppLayout"
import { useCurrentUserId } from "@/hooks/useCurrentUser"
import { useRecipe } from "@/hooks/useRecipe"
import { useFavoritesStore } from "@/store/useFavoritesStore"
import { useRecipesStore } from "@/store/useRecipesStore"
import { router, useLocalSearchParams } from "expo-router"
import { Alert } from "react-native"

// Détail d'une recette : utilisé dans les onglets Découvrir et Mes recettes
function RecipeDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>()
    const { state, retry, isMine } = useRecipe(id)
    const userId = useCurrentUserId()
    const deleteRecipe = useRecipesStore((store) => store.deleteRecipe)
    const removeFavorite = useFavoritesStore((store) => store.removeFavorite)

    // Demande une confirmation avant de supprimer une recette personnelle
    const onDelete = () => {
        Alert.alert("Supprimer la recette", "Cette action est définitive.", [
            { text: "Annuler", style: "cancel" },
            {
                text: "Supprimer",
                style: "destructive",
                onPress: () => {
                    router.back()
                    removeFavorite(userId, id)
                    deleteRecipe(userId, id)
                },
            },
        ])
    }

    return <AppLayout title="Recette" showBack showProfile>
        {state.status === "loading" ? <MoleculeStateMessage type="loading" text="Chargement de la recette…" /> : null}
        {state.status === "error" ? <MoleculeStateMessage type="error" text={state.error} onAction={retry} /> : null}
        {state.status === "success" ? <OrganismRecipeDetail recipe={state.data} /> : null}

        {/* Actions réservées aux recettes créées par l'utilisateur */}
        {state.status === "success" && isMine ? <>
            <AtomButton
                text="Modifier"
                icon="create-outline"
                type="outline"
                onPress={() => router.push({ pathname: "/my-recipes/form", params: { id } })}
            />
            <AtomButton text="Supprimer" icon="trash-outline" type="danger" onPress={onDelete} />
        </> : null}
    </AppLayout>
}

export default RecipeDetailScreen
