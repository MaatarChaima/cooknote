const PREFIX = "cooknote://recipe/"

// Texte placé dans le QR code d'une recette
export function toRecipeQr(recipeId: string): string {
    return PREFIX + recipeId
}

// Lit l'id dans un QR code ; renvoie null si ce n'est pas un QR code CookNote
export function readRecipeQr(text: string): string | null {
    const id = text.startsWith(PREFIX) ? text.slice(PREFIX.length).trim() : ""
    return id === "" ? null : id
}
