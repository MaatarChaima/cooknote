import recipes from "@/assets/data/recipes.json"
import { isRecipe } from "@/utils/guards"
import { readRecipeQr } from "@/utils/recipeQr"
import { scaleQuantity } from "@/utils/scaleQuantity"
import { validateConfirmation, validateEmail, validatePassword, validateRecipeForm } from "@/utils/validators"

describe("scaleQuantity", () => {
    it("double la quantité quand le nombre de personnes double", () => {
        expect(scaleQuantity(200, 2, 4)).toBe(400)
    })

    it("arrondit à 2 chiffres après la virgule", () => {
        expect(scaleQuantity(1, 3, 1)).toBe(0.33)
    })
})

describe("validateurs", () => {
    it("vérifie l'email, le mot de passe et la confirmation", () => {
        expect(validateEmail("ali@mail.com")).toBe("")
        expect(validateEmail("ali@mail")).not.toBe("")
        expect(validatePassword("1234567")).not.toBe("")
        expect(validatePassword("12345678")).toBe("")
        expect(validateConfirmation("12345678", "12345679")).not.toBe("")
    })

    it("refuse une recette sans ingrédient, sans étape ou avec une quantité nulle", () => {
        const form = {
            title: "Test",
            category: "plat",
            difficulty: "facile",
            durationMin: "20",
            servings: "2",
            image: "",
            ingredients: [{ name: "Riz", quantity: "1,5", unit: "g" }],
            steps: ["Cuire"],
        } as const
        const valid = { ...form, ingredients: [...form.ingredients], steps: [...form.steps] }

        expect(validateRecipeForm(valid)).toEqual({})
        expect(validateRecipeForm({ ...valid, ingredients: [] }).ingredients).toBeDefined()
        expect(validateRecipeForm({ ...valid, steps: [] }).steps).toBeDefined()
        expect(validateRecipeForm({ ...valid, ingredients: [{ name: "Riz", quantity: "0", unit: "g" }] }).ingredients).toBeDefined()
    })
})

describe("catalogue", () => {
    it("contient au moins 20 recettes valides dans 5 catégories", () => {
        expect(recipes.length).toBeGreaterThanOrEqual(20)
        expect(recipes.every(isRecipe)).toBe(true)
        expect(new Set(recipes.map((recipe) => recipe.category)).size).toBe(5)
    })
})

describe("readRecipeQr", () => {
    it("lit l'id ou renvoie null si le QR code est inconnu", () => {
        expect(readRecipeQr("cooknote://recipe/r-001")).toBe("r-001")
        expect(readRecipeQr("https://exemple.com")).toBeNull()
    })
})
