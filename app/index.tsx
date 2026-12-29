import { useAuthStore } from "@/store/useAuthStore"
import { Redirect } from "expo-router"

// Point d'entrée : si une session existe, on arrive directement dans la partie privée
export default function Index() {
    const isLoggedIn = useAuthStore((state) => state.sessionUserId !== null)
    return <Redirect href={isLoggedIn ? "/discover" : "/login"} />
}
