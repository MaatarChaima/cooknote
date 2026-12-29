import type { Category, Difficulty, RecipeInput } from "@/types"

// ===== Inscription =====
// Chaque validateur renvoie un message d'erreur, ou "" si la valeur est correcte

export function validateName(name: string): string {
    return name.trim().length >= 2 ? "" : "Le nom doit contenir au moins 2 caractères."
}

export function validateEmail(email: string): string {
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    return isValid ? "" : "L'adresse email n'est pas valide."
}

export function validatePassword(password: string): string {
    return password.length >= 8 ? "" : "Le mot de passe doit contenir au moins 8 caractères."
}

export function validateConfirmation(password: string, confirmation: string): string {
    return confirmation !== "" && password === confirmation ? "" : "Les mots de passe ne sont pas identiques."
}

// ===== Formulaire de recette =====

// Dans un TextInput tout est du texte : les nombres sont donc des string ici
export type IngredientField = { name: string, quantity: string, unit: string }

export type RecipeFormValues = {
    title: string
    category: Category
    difficulty: Difficulty
    durationMin: string
    servings: string
    image: string
    ingredients: IngredientField[]
    steps: string[]
}

// Partial : seuls les champs en erreur ont un message
export type RecipeFormErrors = Partial<Record<keyof RecipeFormValues, string>>

// Accepte "1,5" et "1.5" ; renvoie NaN si le texte n'est pas un nombre
export function toNumber(text: string): number {
    return text.trim() === "" ? NaN : Number(text.replace(",", "."))
}

export function validateRecipeForm(values: RecipeFormValues): RecipeFormErrors {
    const errors: RecipeFormErrors = {}
    const duration = toNumber(values.durationMin)
    const servings = toNumber(values.servings)

    if (values.title.trim() === "") errors.title = "Le titre est obligatoire."
    if (!Number.isInteger(duration) || duration <= 0) errors.durationMin = "Nombre entier > 0."
    if (!Number.isInteger(servings) || servings < 1 || servings > 8) errors.servings = "Entre 1 et 8."

    // Ingrédients : au moins un, avec un nom et une quantité numérique > 0
    const ingredientsAreValid = values.ingredients.every((item) => {
        const quantity = toNumber(item.quantity)
        return item.name.trim() !== "" && Number.isFinite(quantity) && quantity > 0
    })
    if (values.ingredients.length === 0) errors.ingredients = "Ajoute au moins 1 ingrédient."
    else if (!ingredientsAreValid) errors.ingredients = "Chaque ingrédient doit avoir un nom et une quantité > 0."

    // Étapes : au moins une, et aucune vide
    if (values.steps.length === 0) errors.steps = "Ajoute au moins 1 étape."
    else if (values.steps.some((step) => step.trim() === "")) errors.steps = "Remplis ou supprime les étapes vides."

    return errors
}

// Transforme le formulaire (texte) en recette sans id (types métier)
export function toRecipeInput(values: RecipeFormValues): RecipeInput {
    return {
        ...values,
        title: values.title.trim(),
        durationMin: toNumber(values.durationMin),
        servings: toNumber(values.servings),
        ingredients: values.ingredients.map((item) => ({
            name: item.name.trim(),
            quantity: toNumber(item.quantity),
            unit: item.unit.trim(),
        })),
        steps: values.steps.map((step) => step.trim()),
    }
}
