import { Stack } from "expo-router"

// Partie privée : les 4 onglets, plus le profil et le scan affichés par-dessus
export default function PrivateLayout() {
    return <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="profile" />
        {/* Le scan QR s'ouvre en modale */}
        <Stack.Screen name="scan" options={{ presentation: "modal" }} />
    </Stack>
}
