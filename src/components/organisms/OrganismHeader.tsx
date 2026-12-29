import AtomIconButton from "@/components/atoms/AtomIconButton"
import AtomText from "@/components/atoms/AtomText"
import { useTheme } from "@/hooks/useTheme"
import { spacing } from "@/theme/theme"
import { router } from "expo-router"
import { StyleSheet, View } from "react-native"

type OrganismHeaderProps = {
    title: string
    showBack: boolean
    showProfile: boolean
}

// En-tête commun : bouton retour, titre de l'écran et accès au profil
function OrganismHeader(props: OrganismHeaderProps) {
    const { title, showBack, showProfile } = props
    const { colors } = useTheme()

    return <View style={styles.header}>
        {showBack ? <AtomIconButton icon="arrow-back" label="Retour" onPress={() => router.back()} /> : null}
        <AtomText text={title} variant="title" style={styles.title} />
        {showProfile ? <AtomIconButton
            icon="person-circle-outline"
            label="Ouvrir le profil"
            color={colors.primary}
            onPress={() => router.push("/profile")}
        /> : null}
    </View>
}

const styles = StyleSheet.create({
    header: {
        minHeight: 56,
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.xs,
        paddingVertical: spacing.sm,
    },
    title: { flex: 1 },
})

export default OrganismHeader
