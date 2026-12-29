import AtomButton from "@/components/atoms/AtomButton"
import AtomRecipeImage from "@/components/atoms/AtomRecipeImage"
import AtomText from "@/components/atoms/AtomText"
import MoleculeRatingStars from "@/components/molecules/MoleculeRatingStars"
import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import AppLayout from "@/components/templates/AppLayout"
import { useCurrentUserId } from "@/hooks/useCurrentUser"
import { useTheme } from "@/hooks/useTheme"
import { useJournalEntries } from "@/hooks/useUserData"
import { useJournalStore } from "@/store/useJournalStore"
import { radius } from "@/theme/theme"
import { formatDate } from "@/utils/dates"
import { router, useLocalSearchParams } from "expo-router"
import { Alert, StyleSheet, View } from "react-native"

// Détail d'une entrée du carnet
function JournalDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>()
    const { colors } = useTheme()
    const userId = useCurrentUserId()
    const entry = useJournalEntries().find((item) => item.id === id)
    const deleteEntry = useJournalStore((state) => state.deleteEntry)

    // Confirmation avant de supprimer l'entrée et sa photo
    const onDelete = () => {
        Alert.alert("Supprimer l'entrée", "La photo et le commentaire seront supprimés.", [
            { text: "Annuler", style: "cancel" },
            {
                text: "Supprimer",
                style: "destructive",
                onPress: () => {
                    router.back()
                    deleteEntry(userId, id)
                },
            },
        ])
    }

    if (!entry) {
        return <AppLayout title="Carnet" showBack>
            <MoleculeStateMessage type="empty" text="Cette entrée n'existe plus." />
        </AppLayout>
    }

    return <AppLayout title={entry.recipeTitle} showBack showProfile>
        <View style={styles.image}>
            <AtomRecipeImage image={entry.photo} width="100%" height={300} />
        </View>
        <AtomText text={formatDate(entry.date)} variant="label" color={colors.muted} />
        <MoleculeRatingStars rating={entry.rating} size={28} />
        <AtomText text={entry.comment === "" ? "Aucun commentaire." : entry.comment} />
        <AtomButton text="Supprimer" icon="trash-outline" type="danger" onPress={onDelete} />
    </AppLayout>
}

const styles = StyleSheet.create({
    image: { borderRadius: radius.lg, overflow: "hidden" },
})

export default JournalDetailScreen
