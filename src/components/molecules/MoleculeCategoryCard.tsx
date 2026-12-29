import AtomText from "@/components/atoms/AtomText"
import { categoryInfo } from "@/constants/categories"
import { useTheme } from "@/hooks/useTheme"
import { radius, spacing } from "@/theme/theme"
import type { Category } from "@/types"
import { Ionicons } from "@expo/vector-icons"
import { Pressable, StyleSheet } from "react-native"

type MoleculeCategoryCardProps = {
    category: Category
    count: number
    onPress: (category: Category) => void
}

// Case de la grille des catégories
function MoleculeCategoryCard(props: MoleculeCategoryCardProps) {
    const { category, count, onPress } = props
    const { colors } = useTheme()
    const info = categoryInfo[category]

    return <Pressable
        accessibilityRole="button"
        onPress={() => onPress(category)}
        style={({ pressed }) => [styles.card, {
            backgroundColor: colors.card,
            borderColor: colors.border,
            opacity: pressed ? 0.8 : 1,
        }]}
    >
        <Ionicons name={info.icon} size={32} color={info.color} />
        <AtomText text={info.label} variant="label" />
        <AtomText text={`${count} recettes`} variant="caption" color={colors.muted} />
    </Pressable>
}

const styles = StyleSheet.create({
    // maxWidth garde la même largeur quand la dernière ligne contient une seule case
    card: {
        flex: 1,
        maxWidth: "48.5%",
        gap: spacing.xs,
        padding: spacing.lg,
        borderWidth: 1,
        borderRadius: radius.md,
    },
})

export default MoleculeCategoryCard
