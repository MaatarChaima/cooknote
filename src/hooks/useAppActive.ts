import { useEffect, useState } from "react"
import { AppState } from "react-native"

// true quand l'app est au premier plan (la caméra est coupée en arrière-plan)
export function useAppActive(): boolean {
    const [appState, setAppState] = useState(AppState.currentState)

    useEffect(() => {
        const subscription = AppState.addEventListener("change", setAppState)
        // Nettoyage : on retire l'écouteur
        return () => subscription.remove()
    }, [])

    return appState === "active"
}
