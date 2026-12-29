import AtomText from "@/components/atoms/AtomText"
import type { IconName } from "@/constants/categories"
import { useTheme } from "@/hooks/useTheme"
import { radius, spacing } from "@/theme/theme"
import { Ionicons } from "@expo/vector-icons"
import { ActivityIndicator, Pressable, StyleSheet } from "react-native"

type AtomButtonProps = {
    text: string
    onPress: () => void
    type?: "primary" | "outline" | "danger"
    icon?: IconName
    loading?: boolean
    disabled?: boolean
}

// Bouton de l'application : plein (primary), contour (outline) ou rouge (danger)
function AtomButton(props: AtomButtonProps) {
    const { text, onPress, type = "primary", icon, loading = false, disabled = false } = props
    const { colors } = useTheme()
    const isDisabled = disabled || loading
    const mainColor = type === "danger" ? colors.danger : colors.primary
    const textColor = type === "primary" ? colors.onPrimary : mainColor

    return <Pressable
        accessibilityRole="button"
        accessibilityLabel={text}
        onPress={onPress}
        disabled={isDisabled}
        style={({ pressed }) => [styles.button, {
            backgroundColor: type === "primary" ? mainColor : "transparent",
            borderColor: mainColor,
            opacity: isDisabled ? 0.5 : pressed ? 0.8 : 1,
        }]}
    >
        {/* Pendant le chargement, un indicateur remplace l'icône */}
        {loading ? <ActivityIndicator size="small" color={textColor} /> : null}
        {icon && !loading ? <Ionicons name={icon} size={18} color={textColor} /> : null}
        <AtomText text={text} variant="label" color={textColor} style={styles.text} />
    </Pressable>
}

const styles = StyleSheet.create({
    button: {
        minHeight: 48,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.sm,
        paddingHorizontal: spacing.lg,
        borderRadius: radius.md,
        borderWidth: 1.5,
    },
    text: { textAlign: "center", flexShrink: 1 },
})

export default AtomButton
