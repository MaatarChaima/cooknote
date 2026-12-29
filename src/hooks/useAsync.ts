import { getErrorMessage } from "@/utils/errors"
import { useCallback, useEffect, useState } from "react"

type AsyncState<T> =
    | { status: "loading" }
    | { status: "success", data: T }
    | { status: "error", error: string }

// Lance une fonction asynchrone et suit son état : chargement, succès ou erreur.
// La fonction load doit être créée avec useCallback pour ne pas relancer sans fin
export function useAsync<T>(load: () => Promise<T>) {
    const [state, setState] = useState<AsyncState<T>>({ status: "loading" })
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        // Si l'écran se ferme ou si une nouvelle demande part, l'ancienne réponse est ignorée
        let active = true

        async function run() {
            setState({ status: "loading" })
            try {
                const data = await load()
                if (active) setState({ status: "success", data })
            } catch (error) {
                if (active) setState({ status: "error", error: getErrorMessage(error) })
            }
        }
        run()

        return () => {
            active = false
        }
    }, [load, attempt])

    // Bouton Réessayer : changer attempt relance le useEffect
    const retry = useCallback(() => setAttempt((current) => current + 1), [])

    return { state, retry }
}
