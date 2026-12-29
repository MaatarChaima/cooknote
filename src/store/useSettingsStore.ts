import { setSimulateErrors } from "@/repositories/recipeRepository"
import { createStorage } from "@/store/storage"
import type { ThemeMode } from "@/theme/theme"
import { create } from "zustand"
import { persist } from "zustand/middleware"

type State = {
    // Thème choisi par chaque utilisateur
    themeByUser: Record<string, ThemeMode>
    simulateErrors: boolean
}

type Actions = {
    setTheme: (userId: string, mode: ThemeMode) => void
    toggleSimulateErrors: () => void
}

export const useSettingsStore = create<State & Actions>()(
    persist(
        (set, get) => ({
            themeByUser: {},
            simulateErrors: false,

            setTheme: (userId, mode) => set((state) => ({
                themeByUser: { ...state.themeByUser, [userId]: mode },
            })),

            // Réglage de développement : 1 requête sur 3 échoue dans le repository
            toggleSimulateErrors: () => {
                const enabled = !get().simulateErrors
                setSimulateErrors(enabled)
                set({ simulateErrors: enabled })
            },
        }),
        {
            name: "settings",
            storage: createStorage(),
            // Le mode « erreurs » n'est pas enregistré : il est désactivé à chaque démarrage
            partialize: (state) => ({ themeByUser: state.themeByUser }),
        },
    ),
)
