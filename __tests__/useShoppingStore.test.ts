import { selectShoppingCounter, useShoppingStore } from "@/store/useShoppingStore"
import type { Recipe } from "@/types"
import { mergeIngredients } from "@/utils/shopping"

// Les modules natifs n'existent pas dans Jest : on les remplace par des versions simples
jest.mock("react-native-mmkv", () => ({
    createMMKV: () => ({ set: () => undefined, getString: () => undefined, remove: () => undefined }),
}))
let mockId = 0
jest.mock("expo-crypto", () => ({ randomUUID: () => String(++mockId) }))

const recipe: Recipe = {
    id: "r-1",
    title: "Riz",
    category: "plat",
    difficulty: "facile",
    durationMin: 10,
    servings: 2,
    image: "",
    ingredients: [{ name: "Riz", quantity: 100, unit: "g" }, { name: "Sel", quantity: 1, unit: "pincée" }],
    steps: ["Cuire"],
}

// Chaque test commence avec une liste vide
beforeEach(() => useShoppingStore.setState({ itemsByUser: {} }))

describe("useShoppingStore", () => {
    it("ajoute les ingrédients recalculés, seulement pour l'utilisateur concerné", () => {
        useShoppingStore.getState().addRecipe("ali", recipe, 4)
        const { itemsByUser } = useShoppingStore.getState()
        expect(itemsByUser.ali?.[0]?.quantity).toBe(200)
        expect(itemsByUser.sami).toBeUndefined()
    })

    it("compte les articles achetés puis supprime les cochés", () => {
        const { addRecipe, setChecked, removeChecked } = useShoppingStore.getState()
        addRecipe("ali", recipe, 2)
        setChecked("ali", [useShoppingStore.getState().itemsByUser.ali?.[0]?.id ?? ""], true)
        expect(selectShoppingCounter("ali")(useShoppingStore.getState())).toEqual({ bought: 1, total: 2 })

        removeChecked("ali")
        expect(selectShoppingCounter("ali")(useShoppingStore.getState())).toEqual({ bought: 0, total: 1 })
    })

    it("additionne les ingrédients identiques de deux recettes", () => {
        const { addRecipe } = useShoppingStore.getState()
        addRecipe("ali", recipe, 2)
        addRecipe("ali", { ...recipe, id: "r-2" }, 2)
        const rows = mergeIngredients(useShoppingStore.getState().itemsByUser.ali ?? [])
        expect(rows).toHaveLength(2)
        expect(rows[0]?.quantity).toBe(200)
    })
})
