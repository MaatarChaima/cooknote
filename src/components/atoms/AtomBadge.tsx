import AtomText from "@/components/atoms/AtomText"
import type { IconName } from "@/constants/categories"
import { useTheme } from "@/hooks/useTheme"
import { radius, spacing } from "@/theme/theme"
import { Ionicons } from "@expo/vector-icons"
import { StyleSheet, View } from "react-native"

type AtomBadgeProps = {
    text: string
    icon?: IconName
}

// Petite étiquette : durée, difficulté, catégorie…
function AtomBadge(props: AtomBadgeProps) {
    const { text, icon } = props
    const { colors } = useTheme()

    return <View style={[styles.badge, { backgroundColor: colors.background, borderColor: colors.border }]}>
        {icon ? <Ionicons name={icon} size={14} color={colors.primary} /> : null}
        <AtomText text={text} variant="caption" />
    </View>
}

const styles = StyleSheet.create({
    badge: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.xs,
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
        borderRadius: radius.full,
        borderWidth: 1,
    },
})

export default AtomBadge
