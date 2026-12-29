import type { ShoppingItem } from "@/types"

// Une ligne affichée dans l'écran Courses.
// Elle peut regrouper plusieurs articles (vue « Tout regroupé »), d'où la liste d'ids
export type ShoppingRow = {
    ids: string[]
    name: string
    quantity: number
    unit: string
    checked: boolean
}

export type ShoppingSection = {
    key: string
    title: string
    data: ShoppingRow[]
}

function toRow(item: ShoppingItem): ShoppingRow {
    return { ids: [item.id], name: item.name, quantity: item.quantity, unit: item.unit, checked: item.checked }
}

// Vue 1 : une section par recette (reduce construit un objet { recipeId: section })
export function groupByRecipe(items: ShoppingItem[]): ShoppingSection[] {
    const groups = items.reduce<Record<string, ShoppingSection>>((acc, item) => {
        const group = acc[item.recipeId] ?? { key: item.recipeId, title: item.recipeTitle, data: [] }
        return { ...acc, [item.recipeId]: { ...group, data: [...group.data, toRow(item)] } }
    }, {})
    return Object.values(groups)
}

// Vue 2 : les ingrédients identiques (même nom et même unité) sont additionnés
export function mergeIngredients(items: ShoppingItem[]): ShoppingRow[] {
    const merged = items.reduce<Record<string, ShoppingRow>>((acc, item) => {
        const key = `${item.name.toLowerCase()}|${item.unit.toLowerCase()}`
        const row = acc[key]
        if (!row) return { ...acc, [key]: toRow(item) }
        return {
            ...acc,
            [key]: {
                ...row,
                ids: [...row.ids, item.id],
                quantity: Math.round((row.quantity + item.quantity) * 100) / 100,
                checked: row.checked && item.checked,
            },
        }
    }, {})
    return Object.values(merged)
}
