import MoleculeCategoryCard from "@/components/molecules/MoleculeCategoryCard"
import MoleculeFilters from "@/components/molecules/MoleculeFilters"
import MoleculeSearchBar from "@/components/molecules/MoleculeSearchBar"
import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import OrganismDailyRecipe from "@/components/organisms/OrganismDailyRecipe"
import OrganismSearchResults from "@/components/organisms/OrganismSearchResults"
import AppLayout from "@/components/templates/AppLayout"
import { categories } from "@/constants/categories"
import { useCatalogue } from "@/hooks/useCatalogue"
import { useDebounce } from "@/hooks/useDebounce"
import { spacing } from "@/theme/theme"
import type { Difficulty, Recipe } from "@/types"
import { router } from "expo-router"
import { useState } from "react"
import { FlatList, StyleSheet } from "react-native"

// Onglet Découvrir : recherche, filtres, recette du jour et grille des catégories
function DiscoverScreen() {
    const { catalogue, status, error, loadCatalogue } = useCatalogue()
    const [text, setText] = useState("")
    const [difficulty, setDifficulty] = useState<Difficulty | null>(null)
    const [maxDuration, setMaxDuration] = useState<number | null>(null)

    // La recherche part 400 ms après la dernière lettre tapée
    const searchText = useDebounce(text.trim())
    const isSearching = searchText !== "" || difficulty !== null || maxDuration !== null

    const onPressRecipe = (recipe: Recipe) => {
        router.push({ pathname: "/discover/recipe/[id]", params: { id: recipe.id } })
    }

    // Choisit ce qui est affiché sous les filtres
    const renderContent = () => {
        if (isSearching) {
            return <OrganismSearchResults
                text={searchText}
                difficulty={difficulty}
                maxDuration={maxDuration}
                onPressRecipe={onPressRecipe}
            />
        }
        if (status === "error") return <MoleculeStateMessage type="error" text={error} onAction={loadCatalogue} />
        if (status !== "success") return <MoleculeStateMessage type="loading" text="Chargement des recettes…" />

        // Grille des catégories sur 2 colonnes, avec la recette du jour au-dessus
        return <FlatList
            data={categories}
            numColumns={2}
            keyExtractor={(category) => category}
            ListHeaderComponent={<OrganismDailyRecipe onPressRecipe={onPressRecipe} />}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.grid}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => <MoleculeCategoryCard
                category={item}
                count={catalogue.filter((recipe) => recipe.category === item).length}
                onPress={(category) => router.push({
                    pathname: "/discover/category/[category]",
                    params: { category },
                })}
            />}
        />
    }

    return <AppLayout title="Découvrir" showProfile behavior="fixed">
        <MoleculeSearchBar value={text} onChangeText={setText} placeholder="Recette ou ingrédient" />
        <MoleculeFilters
            difficulty={difficulty}
            maxDuration={maxDuration}
            onChangeDifficulty={setDifficulty}
            onChangeDuration={setMaxDuration}
        />
        {renderContent()}
    </AppLayout>
}

const styles = StyleSheet.create({
    row: { gap: spacing.md },
    grid: { gap: spacing.md, paddingBottom: spacing.xl },
})

export default DiscoverScreen
