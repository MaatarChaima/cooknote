import AtomButton from "@/components/atoms/AtomButton"
import AtomRecipeImage from "@/components/atoms/AtomRecipeImage"
import AtomText from "@/components/atoms/AtomText"
import { useTheme } from "@/hooks/useTheme"
import { useRecipesStore } from "@/store/useRecipesStore"
import { radius, spacing } from "@/theme/theme"
import type { Recipe } from "@/types"
import { Pressable, StyleSheet, View } from "react-native"
import { useShallow } from "zustand/react/shallow"

type OrganismDailyRecipeProps = {
    onPressRecipe: (recipe: Recipe) => void
}

// Recette du jour, tirée au hasard dans le catalogue
function OrganismDailyRecipe(props: OrganismDailyRecipeProps) {
    const { onPressRecipe } = props
    const { colors } = useTheme()
    const { daily, dailyStatus, drawDaily } = useRecipesStore(useShallow((state) => ({
        daily: state.daily,
        dailyStatus: state.dailyStatus,
        drawDaily: state.drawDaily,
    })))

    if (!daily) return null
    return <View style={styles.container}>
        <AtomText text="Recette du jour" variant="subtitle" />

        {/* Carte : un appui ouvre le détail */}
        <Pressable
            accessibilityRole="button"
            onPress={() => onPressRecipe(daily)}
            style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
            <AtomRecipeImage image={daily.image} width="100%" height={160} />
            <View style={styles.content}>
                <AtomText text={daily.title} variant="subtitle" />
                <AtomText text={`${daily.durationMin} min · ${daily.servings} pers.`} variant="caption" color={colors.muted} />
            </View>
        </Pressable>

        {/* En cas d'erreur, la recette actuelle reste affichée et on peut réessayer */}
        {dailyStatus === "error"
            ? <AtomText text="Le tirage a échoué. Réessaie." variant="caption" color={colors.danger} />
            : null
        }
        <AtomButton
            text={dailyStatus === "error" ? "Réessayer" : "Une autre recette"}
            icon="shuffle"
            type="outline"
            loading={dailyStatus === "loading"}
            onPress={drawDaily}
        />
        <AtomText text="Catégories" variant="subtitle" style={styles.subtitle} />
    </View>
}

const styles = StyleSheet.create({
    container: { gap: spacing.md, paddingTop: spacing.sm },
    card: { borderWidth: 1, borderRadius: radius.lg, overflow: "hidden" },
    content: { padding: spacing.lg, gap: spacing.xs },
    subtitle: { marginTop: spacing.sm },
})

export default OrganismDailyRecipe
