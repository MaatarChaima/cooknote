import MoleculeRecipeCard from "@/components/molecules/MoleculeRecipeCard"
import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import { spacing } from "@/theme/theme"
import type { Recipe } from "@/types"
import { FlatList, StyleSheet } from "react-native"

type OrganismRecipeListProps = {
    recipes: Recipe[]
    emptyText: string
    onPressRecipe: (recipe: Recipe) => void
}

// Liste de recettes avec un message quand elle est vide
function OrganismRecipeList(props: OrganismRecipeListProps) {
    const { recipes, emptyText, onPressRecipe } = props

    return <FlatList
        data={recipes}
        keyExtractor={(recipe) => recipe.id}
        renderItem={({ item }) => <MoleculeRecipeCard recipe={item} onPress={onPressRecipe} />}
        ListEmptyComponent={<MoleculeStateMessage type="empty" text={emptyText} />}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
    />
}

const styles = StyleSheet.create({
    content: { flexGrow: 1, gap: spacing.md, paddingBottom: spacing.xl },
})

export default OrganismRecipeList
