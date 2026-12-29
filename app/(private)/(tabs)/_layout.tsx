import type { IconName } from "@/constants/categories"
import { useTheme } from "@/hooks/useTheme"
import { Ionicons } from "@expo/vector-icons"
import { Tabs } from "expo-router/js-tabs"

// Les 4 onglets : nom du dossier (ou fichier), titre et icône
const tabs: { name: string, title: string, icon: IconName }[] = [
    { name: "discover", title: "Découvrir", icon: "compass-outline" },
    { name: "my-recipes", title: "Mes recettes", icon: "heart-outline" },
    { name: "shopping", title: "Courses", icon: "cart-outline" },
    { name: "journal", title: "Carnet", icon: "book-outline" },
]

// Barre d'onglets de la partie privée
export default function TabsLayout() {
    const { colors } = useTheme()

    return <Tabs screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.border },
    }}>
        {tabs.map((tab) => <Tabs.Screen
            key={tab.name}
            name={tab.name}
            options={{
                title: tab.title,
                tabBarIcon: ({ focused, size }) => <Ionicons
                    name={tab.icon}
                    size={size}
                    color={focused ? colors.primary : colors.muted}
                />,
            }}
        />)}
    </Tabs>
}
