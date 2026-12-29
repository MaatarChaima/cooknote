import { createStorage } from "@/store/storage"
import type { JournalEntry } from "@/types"
import { deletePhoto } from "@/utils/photos"
import { randomUUID } from "expo-crypto"
import { create } from "zustand"
import { persist } from "zustand/middleware"

type State = {
    // Plats réalisés, rangés par utilisateur
    entriesByUser: Record<string, JournalEntry[]>
}

type Actions = {
    addEntry: (userId: string, entry: Omit<JournalEntry, "id">) => void
    deleteEntry: (userId: string, entryId: string) => void
    deleteUserData: (userId: string) => void
}

export const useJournalStore = create<State & Actions>()(
    persist(
        (set, get) => ({
            entriesByUser: {},

            // Ajoute une entrée et garde la liste triée, la plus récente en premier
            addEntry: (userId, entry) => {
                const entries = get().entriesByUser[userId] ?? []
                const updated = [{ ...entry, id: randomUUID() }, ...entries]
                    .sort((a, b) => b.date.localeCompare(a.date))
                set((state) => ({ entriesByUser: { ...state.entriesByUser, [userId]: updated } }))
            },

            deleteEntry: (userId, entryId) => {
                const entries = get().entriesByUser[userId] ?? []
                const deleted = entries.find((entry) => entry.id === entryId)
                if (deleted) deletePhoto(deleted.photo)

                const remaining = entries.filter((entry) => entry.id !== entryId)
                set((state) => ({ entriesByUser: { ...state.entriesByUser, [userId]: remaining } }))
            },

            deleteUserData: (userId) => {
                get().entriesByUser[userId]?.forEach((entry) => deletePhoto(entry.photo))
                set((state) => ({ entriesByUser: { ...state.entriesByUser, [userId]: [] } }))
            },
        }),
        { name: "journal", storage: createStorage() },
    ),
)

// Sélecteur dérivé : note moyenne du carnet (0 si le carnet est vide)
export function selectAverageRating(userId: string) {
    return (state: State) => {
        const entries = state.entriesByUser[userId] ?? []
        if (entries.length === 0) return 0
        const total = entries.reduce((sum, entry) => sum + entry.rating, 0)
        return Math.round((total / entries.length) * 10) / 10
    }
}
