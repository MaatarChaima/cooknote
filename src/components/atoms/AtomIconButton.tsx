import type { IconName } from "@/constants/categories"
import { useTheme } from "@/hooks/useTheme"
import { Ionicons } from "@expo/vector-icons"
import { Pressable, StyleSheet } from "react-native"

type AtomIconButtonProps = {
    icon: IconName
    // Texte lu par les lecteurs d'écran, car une icône n'a pas de texte
    label: string
    onPress: () => void
    color?: string
    disabled?: boolean
}

// Bouton composé d'une seule icône (retour, favori, supprimer…)
function AtomIconButton(props: AtomIconButtonProps) {
    const { icon, label, onPress, color, disabled = false } = props
    const { colors } = useTheme()

    return <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={onPress}
        disabled={disabled}
        style={({ pressed }) => [styles.button, { opacity: disabled ? 0.3 : pressed ? 0.6 : 1 }]}
    >
        <Ionicons name={icon} size={24} color={color ?? colors.text} />
    </Pressable>
}

const styles = StyleSheet.create({
    button: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
})

export default AtomIconButton
