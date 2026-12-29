import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import type { IconName } from "@/constants/categories"
import { useTheme } from "@/hooks/useTheme"
import { spacing } from "@/theme/theme"
import { Ionicons } from "@expo/vector-icons"
import { ActivityIndicator, StyleSheet, View } from "react-native"

type MoleculeStateMessageProps = {
    type: "loading" | "empty" | "error"
    text: string
    icon?: IconName
    // Bouton optionnel (ex. Réessayer)
    actionText?: string
    onAction?: () => void
}

// Les 3 états obligatoires d'une liste : chargement, vide et erreur
function MoleculeStateMessage(props: MoleculeStateMessageProps) {
    const { type, text, icon = "file-tray-outline", actionText = "Réessayer", onAction } = props
    const { colors } = useTheme()

    return <View style={styles.container}>
        {type === "loading"
            ? <ActivityIndicator size="large" color={colors.primary} />
            : <Ionicons
                name={type === "error" ? "alert-circle-outline" : icon}
                size={48}
                color={type === "error" ? colors.danger : colors.muted}
            />
        }
        <AtomText text={text} color={colors.muted} style={styles.text} />
        {onAction ? <AtomButton text={actionText} type="outline" onPress={onAction} /> : null}
    </View>
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, alignItems: "center", justifyContent: "center", gap: spacing.md, padding: spacing.xl },
    text: { textAlign: "center" },
})

export default MoleculeStateMessage
