import { useCurrentUserId } from "@/hooks/useCurrentUser"
import { useSettingsStore } from "@/store/useSettingsStore"
import { colors, type ThemeColors, type ThemeMode } from "@/theme/theme"
import { createContext, type ReactNode, useMemo } from "react"

type ThemeContextValue = {
    mode: ThemeMode
    colors: ThemeColors
    toggleTheme: () => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

// Donne le thème à toute l'application.
// Le choix est enregistré dans MMKV grâce au store des réglages
export function ThemeProvider(props: { children: ReactNode }) {
    const userId = useCurrentUserId()
    const mode = useSettingsStore((state) => state.themeByUser[userId] ?? "light")
    const setTheme = useSettingsStore((state) => state.setTheme)

    // useMemo évite de recréer l'objet (et de redessiner toute l'app) à chaque rendu
    const value = useMemo<ThemeContextValue>(() => ({
        mode,
        colors: colors[mode],
        toggleTheme: () => setTheme(userId, mode === "light" ? "dark" : "light"),
    }), [mode, setTheme, userId])

    return <ThemeContext.Provider value={value}>
        {props.children}
    </ThemeContext.Provider>
}
