import { useRecipesStore } from "@/store/useRecipesStore"
import { useEffect } from "react"
import { useShallow } from "zustand/react/shallow"

// Donne le catalogue et le charge une seule fois, au premier écran qui en a besoin
export function useCatalogue() {
    // useShallow : le composant est redessiné seulement si une de ces valeurs change
    const catalogueState = useRecipesStore(useShallow((state) => ({
        catalogue: state.catalogue,
        status: state.status,
        error: state.error,
        loadCatalogue: state.loadCatalogue,
    })))
    const { status, loadCatalogue } = catalogueState

    useEffect(() => {
        if (status === "idle") loadCatalogue()
    }, [status, loadCatalogue])

    return catalogueState
}
