import AtomText from "@/components/atoms/AtomText"
import MoleculeSearchBar from "@/components/molecules/MoleculeSearchBar"
import OrganismModal from "@/components/organisms/OrganismModal"
import { useTheme } from "@/hooks/useTheme"
import { spacing } from "@/theme/theme"
import type { Recipe } from "@/types"
import { useState } from "react"
import { FlatList, Pressable, StyleSheet } from "react-native"

type OrganismRecipePickerProps = {
    visible: boolean
    recipes: Recipe[]
    onSelect: (recipe: Recipe) => void
    onClose: () => void
}

// Fenêtre pour choisir une recette dans une liste (nouvelle entrée du carnet)
function OrganismRecipePicker(props: OrganismRecipePickerProps) {
    const { visible, recipes, onSelect, onClose } = props
    const { colors } = useTheme()
    const [text, setText] = useState("")
    const filtered = recipes.filter((recipe) => recipe.title.toLowerCase().includes(text.trim().toLowerCase()))

    return <OrganismModal visible={visible} title="Choisir une recette" onClose={onClose}>
        <MoleculeSearchBar value={text} onChangeText={setText} placeholder="Filtrer par titre" />
        <FlatList
            data={filtered}
            keyExtractor={(recipe) => recipe.id}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={<AtomText text="Aucune recette trouvée." color={colors.muted} />}
            renderItem={({ item }) => <Pressable
                accessibilityRole="button"
                onPress={() => onSelect(item)}
                style={[styles.item, { borderColor: colors.border }]}
            >
                <AtomText text={item.title} />
            </Pressable>}
        />
    </OrganismModal>
}

const styles = StyleSheet.create({
    item: { paddingVertical: spacing.md, borderBottomWidth: 1 },
})

export default OrganismRecipePicker
