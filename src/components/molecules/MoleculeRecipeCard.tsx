import AtomRecipeImage from "@/components/atoms/AtomRecipeImage"
import AtomText from "@/components/atoms/AtomText"
import { categoryInfo, difficultyLabel } from "@/constants/categories"
import { useTheme } from "@/hooks/useTheme"
import { radius, spacing } from "@/theme/theme"
import type { Recipe } from "@/types"
import { memo } from "react"
import { Pressable, StyleSheet, View } from "react-native"

type MoleculeRecipeCardProps = {
    recipe: Recipe
    onPress: (recipe: Recipe) => void
}

// Carte d'une recette dans une liste : image, titre, catégorie, durée et difficulté
function MoleculeRecipeCard(props: MoleculeRecipeCardProps) {
    const { recipe, onPress } = props
    const { colors } = useTheme()

    return <Pressable
        accessibilityRole="button"
        onPress={() => onPress(recipe)}
        style={({ pressed }) => [styles.card, {
            backgroundColor: colors.card,
            borderColor: colors.border,
            opacity: pressed ? 0.8 : 1,
        }]}
    >
        <AtomRecipeImage image={recipe.image} width={104} height={92} />
        <View style={styles.content}>
            <AtomText text={recipe.title} variant="label" style={styles.title} />
            <AtomText text={categoryInfo[recipe.category].label} variant="caption" color={colors.primary} />
            <AtomText
                text={`${recipe.durationMin} min · ${difficultyLabel[recipe.difficulty]}`}
                variant="caption"
                color={colors.muted}
            />
        </View>
    </Pressable>
}

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        borderRadius: radius.md,
        borderWidth: 1,
        overflow: "hidden",
    },
    content: { flex: 1, justifyContent: "center", gap: spacing.xs, padding: spacing.md },
    title: { fontSize: 16 },
})

// memo : une carte n'est pas redessinée si sa recette n'a pas changé
export default memo(MoleculeRecipeCard)
