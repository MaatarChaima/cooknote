// Affiche une date ISO en français : "20 décembre 2026"
export function formatDate(isoDate: string): string {
    return new Date(isoDate).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })
}
