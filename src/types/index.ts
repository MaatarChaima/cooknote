// ===== Types métier de l'application =====

// Unions : seules ces valeurs sont acceptées
export type Category = "entree" | "plat" | "dessert" | "petit-dejeuner" | "snack"
export type Difficulty = "facile" | "moyen" | "difficile"

// État d'une action asynchrone
export type Status = "idle" | "loading" | "success" | "error"

export type Ingredient = {
    name: string
    quantity: number
    unit: string
}

export type Recipe = {
    id: string
    title: string
    category: Category
    difficulty: Difficulty
    durationMin: number
    servings: number
    // Nom du fichier image (catalogue ou dossier photos de l'app)
    image: string
    ingredients: Ingredient[]
    steps: string[]
}

// Une recette sans id : utilisée par le formulaire (l'id est créé par le store)
export type RecipeInput = Omit<Recipe, "id">

// Le mot de passe n'est jamais gardé en clair : on garde le sel et le hash
export type User = {
    id: string
    name: string
    email: string
    salt: string
    passwordHash: string
}

export type ShoppingItem = {
    id: string
    recipeId: string
    recipeTitle: string
    name: string
    quantity: number
    unit: string
    checked: boolean
}

export type JournalEntry = {
    id: string
    recipeId: string
    // Le titre est copié pour rester lisible même si la recette est supprimée
    recipeTitle: string
    photo: string
    // Date au format ISO (une Date ne peut pas être enregistrée en JSON)
    date: string
    rating: number
    comment: string
}
