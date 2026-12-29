import AtomRecipeImage from "@/components/atoms/AtomRecipeImage"
import AtomText from "@/components/atoms/AtomText"
import MoleculeRatingStars from "@/components/molecules/MoleculeRatingStars"
import { useTheme } from "@/hooks/useTheme"
import { radius, spacing } from "@/theme/theme"
import type { JournalEntry } from "@/types"
import { formatDate } from "@/utils/dates"
import { Pressable, StyleSheet, View } from "react-native"

type MoleculeJournalCardProps = {
    entry: JournalEntry
    onPress: () => void
}

// Carte d'une entrée du carnet : photo, recette, date et note
function MoleculeJournalCard(props: MoleculeJournalCardProps) {
    const { entry, onPress } = props
    const { colors } = useTheme()

    return <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
    >
        <AtomRecipeImage image={entry.photo} width={104} height={104} />
        <View style={styles.content}>
            <AtomText text={entry.recipeTitle} variant="label" style={styles.title} />
            <AtomText text={formatDate(entry.date)} variant="caption" color={colors.muted} />
            <MoleculeRatingStars rating={entry.rating} />
        </View>
    </Pressable>
}

const styles = StyleSheet.create({
    card: { flexDirection: "row", borderWidth: 1, borderRadius: radius.md, overflow: "hidden" },
    content: { flex: 1, justifyContent: "center", gap: spacing.xs, padding: spacing.md },
    title: { fontSize: 16 },
})

export default MoleculeJournalCard
