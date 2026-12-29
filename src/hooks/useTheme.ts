import { ThemeContext } from "@/theme/ThemeContext"
import { useContext } from "react"

// Raccourci pour lire le thème dans un composant
export function useTheme() {
    const context = useContext(ThemeContext)
    if (!context) throw new Error("useTheme doit être utilisé dans ThemeProvider")
    return context
}
