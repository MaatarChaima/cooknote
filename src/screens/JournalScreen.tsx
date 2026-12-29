import AtomButton from "@/components/atoms/AtomButton"
import MoleculeJournalCard from "@/components/molecules/MoleculeJournalCard"
import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import AppLayout from "@/components/templates/AppLayout"
import { useJournalEntries } from "@/hooks/useUserData"
import { spacing } from "@/theme/theme"
import { router } from "expo-router"
import { FlatList, StyleSheet } from "react-native"

// Onglet Carnet : liste des plats réalisés
function JournalScreen() {
    const entries = useJournalEntries()

    return <AppLayout title="Carnet" showProfile behavior="fixed">
        <AtomButton text="Nouvelle entrée" icon="add" onPress={() => router.push("/journal/new")} />
        <FlatList
            data={entries}
            keyExtractor={(entry) => entry.id}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={<MoleculeStateMessage
                type="empty"
                icon="book-outline"
                text="Ton carnet est vide. Photographie ton prochain plat !"
            />}
            renderItem={({ item }) => <MoleculeJournalCard
                entry={item}
                onPress={() => router.push({ pathname: "/journal/[id]", params: { id: item.id } })}
            />}
        />
    </AppLayout>
}

const styles = StyleSheet.create({
    content: { flexGrow: 1, gap: spacing.md, paddingVertical: spacing.lg },
})

export default JournalScreen
