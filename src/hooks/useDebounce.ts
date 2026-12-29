import { useEffect, useState } from "react"

// Renvoie la valeur seulement quand elle n'a pas changé pendant le délai (400 ms)
export function useDebounce<T>(value: T, delay = 400): T {
    const [debounced, setDebounced] = useState(value)

    useEffect(() => {
        const timer = setTimeout(() => setDebounced(value), delay)
        // Nettoyage : si l'utilisateur tape une autre lettre, l'ancien minuteur est annulé
        return () => clearTimeout(timer)
    }, [value, delay])

    return debounced
}
