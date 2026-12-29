// Recalcule une quantité quand le nombre de personnes change
// Exemple : 200 g pour 2 personnes -> 400 g pour 4 personnes
export function scaleQuantity(quantity: number, baseServings: number, servings: number): number {
    if (baseServings <= 0) return quantity
    const scaled = (quantity * servings) / baseServings
    // On garde 2 chiffres après la virgule au maximum
    return Math.round(scaled * 100) / 100
}

// Affiche une quantité avec une virgule : 0.5 pièce -> "0,5 pièce"
export function formatQuantity(quantity: number, unit: string): string {
    return `${String(quantity).replace(".", ",")} ${unit}`.trim()
}
