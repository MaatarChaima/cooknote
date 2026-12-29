// Dans un catch, l'erreur est de type unknown : on récupère son message proprement
export function getErrorMessage(error: unknown): string {
    return error instanceof Error ? error.message : "Une erreur inattendue est survenue."
}
