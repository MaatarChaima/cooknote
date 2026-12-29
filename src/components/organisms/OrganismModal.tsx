import AtomIconButton from "@/components/atoms/AtomIconButton"
import AtomText from "@/components/atoms/AtomText"
import { useTheme } from "@/hooks/useTheme"
import { radius, spacing } from "@/theme/theme"
import type { ReactNode } from "react"
import { Modal, Pressable, StyleSheet, View } from "react-native"

type OrganismModalProps = {
    visible: boolean
    title: string
    onClose: () => void
    children: ReactNode
}

// Fenêtre centrée : se ferme avec la croix, en touchant le fond ou avec le bouton retour Android
function OrganismModal(props: OrganismModalProps) {
    const { visible, title, onClose, children } = props
    const { colors } = useTheme()

    return <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
        <View style={styles.center}>
            <Pressable style={styles.backdrop} accessibilityLabel="Fermer la fenêtre" onPress={onClose} />
            <View style={[styles.box, { backgroundColor: colors.card }]}>
                <View style={styles.header}>
                    <AtomText text={title} variant="subtitle" style={styles.title} />
                    <AtomIconButton icon="close" label="Fermer" onPress={onClose} />
                </View>
                {children}
            </View>
        </View>
    </Modal>
}

const styles = StyleSheet.create({
    center: { flex: 1, justifyContent: "center", padding: spacing.xl },
    backdrop: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, backgroundColor: "rgba(0,0,0,0.5)" },
    box: { maxHeight: "80%", borderRadius: radius.lg, padding: spacing.lg, gap: spacing.md },
    header: { flexDirection: "row", alignItems: "center" },
    title: { flex: 1 },
})

export default OrganismModal
