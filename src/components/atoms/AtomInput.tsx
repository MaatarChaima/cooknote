import { useTheme } from "@/hooks/useTheme"
import { radius, spacing } from "@/theme/theme"
import { StyleSheet, TextInput, type TextInputProps } from "react-native"

type AtomInputProps = TextInputProps & {
    hasError?: boolean
}

// Champ de saisie aux couleurs du thème ; la bordure devient rouge en cas d'erreur
function AtomInput(props: AtomInputProps) {
    const { hasError = false, style, ...inputProps } = props
    const { colors } = useTheme()

    return <TextInput
        placeholderTextColor={colors.muted}
        {...inputProps}
        style={[styles.input, {
            backgroundColor: colors.card,
            borderColor: hasError ? colors.danger : colors.border,
            color: colors.text,
        }, style]}
    />
}

const styles = StyleSheet.create({
    input: {
        minHeight: 48,
        borderWidth: 1,
        borderRadius: radius.md,
        paddingHorizontal: spacing.md,
        fontSize: 16,
    },
})

export default AtomInput
