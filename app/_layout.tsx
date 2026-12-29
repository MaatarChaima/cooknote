import { useHydration } from "@/hooks/useHydration"
import { useAuthStore } from "@/store/useAuthStore"
import { ThemeProvider } from "@/theme/ThemeContext"
import { Stack } from "expo-router"
import * as SplashScreen from "expo-splash-screen"
import { useEffect } from "react"

// Le splash natif reste affiché jusqu'à l'appel de hide()
SplashScreen.preventAutoHideAsync()

// Racine de l'application : splash, thème et séparation public / privé
export default function RootLayout() {
    const hydrated = useHydration()
    const isLoggedIn = useAuthStore((state) => state.sessionUserId !== null)

    // Le splash est masqué quand tous les stores ont relu MMKV
    useEffect(() => {
        if (hydrated) SplashScreen.hide()
    }, [hydrated])

    if (!hydrated) return null

    // Stack.Protected : les écrans dont la garde est fausse sont inaccessibles.
    // Connexion ou déconnexion change isLoggedIn, donc la redirection est automatique
    return <ThemeProvider>
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Protected guard={!isLoggedIn}>
                <Stack.Screen name="(public)" />
            </Stack.Protected>
            <Stack.Protected guard={isLoggedIn}>
                <Stack.Screen name="(private)" />
            </Stack.Protected>
        </Stack>
    </ThemeProvider>
}
