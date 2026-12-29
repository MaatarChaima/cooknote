import { Stack } from "expo-router"

// La liste reste toujours en dessous, même si on ouvre directement un autre écran de la pile
export const unstable_settings = { initialRouteName: "index" }

// Stack de l'onglet : Mes recettes → Formulaire → Détail recette
export default function StackLayout() {
    return <Stack screenOptions={{ headerShown: false }} />
}
