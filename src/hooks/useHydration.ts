import { useAuthStore } from "@/store/useAuthStore"
import { useFavoritesStore } from "@/store/useFavoritesStore"
import { useJournalStore } from "@/store/useJournalStore"
import { useRecipesStore } from "@/store/useRecipesStore"
import { useSettingsStore } from "@/store/useSettingsStore"
import { useShoppingStore } from "@/store/useShoppingStore"
import { useEffect, useState } from "react"

// La partie persist de tous les stores enregistrés dans MMKV
const persistedStores = [
    useAuthStore.persist,
    useRecipesStore.persist,
    useFavoritesStore.persist,
    useShoppingStore.persist,
    useJournalStore.persist,
    useSettingsStore.persist,
]

function allHydrated(): boolean {
    return persistedStores.every((store) => store.hasHydrated())
}

// Renvoie true quand tous les stores ont relu leurs données dans MMKV
export function useHydration(): boolean {
    const [hydrated, setHydrated] = useState(allHydrated)

    useEffect(() => {
        // À chaque store terminé, on vérifie si tous les autres le sont aussi
        const unsubscribes = persistedStores.map((store) =>
            store.onFinishHydration(() => setHydrated(allHydrated()))
        )
        // Nettoyage : on arrête d'écouter quand le composant disparaît
        return () => unsubscribes.forEach((unsubscribe) => unsubscribe())
    }, [])

    return hydrated
}
