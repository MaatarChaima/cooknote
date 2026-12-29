import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import AppLayout from "@/components/templates/AppLayout"
import { useCurrentUser, useCurrentUserId } from "@/hooks/useCurrentUser"
import { useTheme } from "@/hooks/useTheme"
import { useFavoriteIds, useJournalEntries, useMyRecipes } from "@/hooks/useUserData"
import { useAuthStore } from "@/store/useAuthStore"
import { useFavoritesStore } from "@/store/useFavoritesStore"
import { selectAverageRating, useJournalStore } from "@/store/useJournalStore"
import { useRecipesStore } from "@/store/useRecipesStore"
import { useSettingsStore } from "@/store/useSettingsStore"
import { useShoppingStore } from "@/store/useShoppingStore"
import { radius, spacing } from "@/theme/theme"
import { Alert, StyleSheet, Switch, View } from "react-native"

// Une case de statistique : une valeur et son nom
function Stat(props: { value: string, label: string }) {
    const { colors } = useTheme()

    return <View style={[styles.stat, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <AtomText text={props.value} variant="title" color={colors.primary} />
        <AtomText text={props.label} variant="caption" color={colors.muted} />
    </View>
}

// Une ligne de réglage avec un interrupteur
function Setting(props: { label: string, description: string, value: boolean, onChange: () => void }) {
    const { colors } = useTheme()

    return <View style={[styles.setting, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.flex}>
            <AtomText text={props.label} variant="label" />
            <AtomText text={props.description} variant="caption" color={colors.muted} />
        </View>
        <Switch
            accessibilityLabel={props.label}
            value={props.value}
            onValueChange={props.onChange}
            trackColor={{ true: colors.primary, false: colors.border }}
        />
    </View>
}

// Profil : nom, statistiques, réglages et compte
function ProfileScreen() {
    const { colors, mode, toggleTheme } = useTheme()
    const user = useCurrentUser()
    const userId = useCurrentUserId()

    // Statistiques : calculées à partir des stores, jamais enregistrées
    const favoriteCount = useFavoriteIds().length
    const recipeCount = useMyRecipes().length
    const journalCount = useJournalEntries().length
    const averageRating = useJournalStore(selectAverageRating(userId))

    const simulateErrors = useSettingsStore((state) => state.simulateErrors)
    const toggleSimulateErrors = useSettingsStore((state) => state.toggleSimulateErrors)

    const logout = useAuthStore((state) => state.logout)
    const deleteAccount = useAuthStore((state) => state.deleteAccount)
    const deleteRecipes = useRecipesStore((state) => state.deleteUserData)
    const deleteFavorites = useFavoritesStore((state) => state.deleteUserData)
    const deleteJournal = useJournalStore((state) => state.deleteUserData)
    const clearShopping = useShoppingStore((state) => state.clear)

    // Supprime les données de l'utilisateur dans chaque store, puis son compte
    const onDeleteAccount = () => {
        Alert.alert("Supprimer le compte", "Toutes tes données seront supprimées de ce téléphone.", [
            { text: "Annuler", style: "cancel" },
            {
                text: "Supprimer",
                style: "destructive",
                onPress: () => {
                    deleteRecipes(userId)
                    deleteFavorites(userId)
                    deleteJournal(userId)
                    clearShopping(userId)
                    deleteAccount(userId)
                },
            },
        ])
    }

    return <AppLayout title="Profil" showBack>
        <View>
            <AtomText text={user?.name ?? ""} variant="subtitle" />
            <AtomText text={user?.email ?? ""} color={colors.muted} />
        </View>

        {/* Statistiques sur 2 colonnes */}
        <View style={styles.stats}>
            <Stat value={String(favoriteCount)} label="Favoris" />
            <Stat value={String(recipeCount)} label="Recettes créées" />
            <Stat value={String(journalCount)} label="Plats réalisés" />
            <Stat
                value={averageRating === 0 ? "–" : `${String(averageRating).replace(".", ",")} / 5`}
                label="Note moyenne"
            />
        </View>

        {/* Réglages */}
        <Setting
            label="Thème sombre"
            description="Ton choix est gardé sur ce téléphone."
            value={mode === "dark"}
            onChange={toggleTheme}
        />
        <Setting
            label="Simuler des erreurs"
            description="Développement : 1 requête sur 3 échoue."
            value={simulateErrors}
            onChange={toggleSimulateErrors}
        />

        {/* Compte */}
        <AtomButton text="Se déconnecter" icon="log-out-outline" type="outline" onPress={logout} />
        <AtomButton text="Supprimer mon compte" icon="trash-outline" type="danger" onPress={onDeleteAccount} />
    </AppLayout>
}

const styles = StyleSheet.create({
    stats: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
    stat: { flexGrow: 1, flexBasis: "45%", padding: spacing.lg, borderWidth: 1, borderRadius: radius.md },
    setting: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        padding: spacing.lg,
        borderWidth: 1,
        borderRadius: radius.md,
    },
    flex: { flex: 1 },
})

export default ProfileScreen
