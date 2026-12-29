import AtomText from "@/components/atoms/AtomText"
import { useTheme } from "@/hooks/useTheme"
import { radius, spacing } from "@/theme/theme"
import { Pressable, StyleSheet } from "react-native"

type AtomChipProps = {
    text: string
    selected: boolean
    onPress: () => void
}

// Choix sélectionnable : filtres, catégorie et difficulté du formulaire
function AtomChip(props: AtomChipProps) {
    const { text, selected, onPress } = props
    const { colors } = useTheme()

    return <Pressable
        accessibilityRole="button"
        accessibilityState={{ selected }}
        onPress={onPress}
        style={[styles.chip, {
            backgroundColor: selected ? colors.primary : colors.card,
            borderColor: selected ? colors.primary : colors.border,
        }]}
    >
        <AtomText text={text} variant="label" color={selected ? colors.onPrimary : colors.text} />
    </Pressable>
}

const styles = StyleSheet.create({
    chip: {
        minHeight: 40,
        justifyContent: "center",
        paddingHorizontal: spacing.md,
        borderRadius: radius.full,
        borderWidth: 1,
    },
})

export default AtomChip
