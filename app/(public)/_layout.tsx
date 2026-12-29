import { Stack } from "expo-router"

// Partie publique : Connexion → Inscription
export default function PublicLayout() {
    return <Stack screenOptions={{ headerShown: false }} />
}
