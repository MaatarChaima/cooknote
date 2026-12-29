import AtomText from "@/components/atoms/AtomText"
import { useTheme } from "@/hooks/useTheme"
import { spacing } from "@/theme/theme"
import { formatQuantity } from "@/utils/scaleQuantity"
import type { ShoppingRow } from "@/utils/shopping"
import { Ionicons } from "@expo/vector-icons"
import { Pressable, StyleSheet } from "react-native"

type MoleculeShoppingRowProps = {
    row: ShoppingRow
    onToggle: () => void
}

// Un article de la liste de courses : un appui le coche ou le décoche
function MoleculeShoppingRow(props: MoleculeShoppingRowProps) {
    const { row, onToggle } = props
    const { colors } = useTheme()

    return <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: row.checked }}
        onPress={onToggle}
        style={[styles.row, { borderColor: colors.border }]}
    >
        <Ionicons
            name={row.checked ? "checkbox" : "square-outline"}
            size={24}
            color={row.checked ? colors.primary : colors.muted}
        />
        <AtomText
            text={row.name}
            color={row.checked ? colors.muted : colors.text}
            style={[styles.name, row.checked ? styles.checked : null]}
        />
        <AtomText text={formatQuantity(row.quantity, row.unit)} variant="label" color={colors.muted} />
    </Pressable>
}

const styles = StyleSheet.create({
    row: {
        minHeight: 48,
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        borderBottomWidth: 1,
    },
    name: { flex: 1 },
    checked: { textDecorationLine: "line-through" },
})

export default MoleculeShoppingRow
