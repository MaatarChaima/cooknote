import AtomButton from "@/components/atoms/AtomButton"
import AtomChip from "@/components/atoms/AtomChip"
import AtomText from "@/components/atoms/AtomText"
import MoleculeField from "@/components/molecules/MoleculeField"
import OrganismIngredientsForm from "@/components/organisms/OrganismIngredientsForm"
import OrganismPhotoPicker from "@/components/organisms/OrganismPhotoPicker"
import OrganismStepsForm from "@/components/organisms/OrganismStepsForm"
import AppLayout from "@/components/templates/AppLayout"
import { categories, categoryInfo, difficulties, difficultyLabel } from "@/constants/categories"
import { useCurrentUserId } from "@/hooks/useCurrentUser"
import { useTheme } from "@/hooks/useTheme"
import { useMyRecipes } from "@/hooks/useUserData"
import { useRecipesStore } from "@/store/useRecipesStore"
import { spacing } from "@/theme/theme"
import type { Recipe } from "@/types"
import { savePhoto } from "@/utils/photos"
import { type RecipeFormErrors, type RecipeFormValues, toRecipeInput, validateRecipeForm } from "@/utils/validators"
import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { Alert, StyleSheet, View } from "react-native"

const emptyForm: RecipeFormValues = {
    title: "",
    category: "plat",
    difficulty: "facile",
    durationMin: "",
    servings: "2",
    image: "",
    ingredients: [{ name: "", quantity: "", unit: "" }],
    steps: [""],
}

// Modification : remplit le formulaire avec la recette existante (les nombres deviennent du texte)
function toFormValues(recipe: Recipe): RecipeFormValues {
    return {
        ...recipe,
        durationMin: String(recipe.durationMin),
        servings: String(recipe.servings),
        ingredients: recipe.ingredients.map((item) => ({ ...item, quantity: String(item.quantity) })),
    }
}

// Formulaire de création (sans id) ou de modification (avec id)
function RecipeFormScreen() {
    const { id } = useLocalSearchParams<{ id?: string }>()
    const { colors } = useTheme()
    const userId = useCurrentUserId()
    const recipe = useMyRecipes().find((item) => item.id === id)
    const createRecipe = useRecipesStore((state) => state.createRecipe)
    const updateRecipe = useRecipesStore((state) => state.updateRecipe)

    const [values, setValues] = useState<RecipeFormValues>(recipe ? toFormValues(recipe) : emptyForm)
    const [errors, setErrors] = useState<RecipeFormErrors>({})
    const [saving, setSaving] = useState(false)

    // Modifie un ou plusieurs champs et efface leurs erreurs.
    // Partial permet d'envoyer seulement les champs modifiés
    const onChange = (changes: Partial<RecipeFormValues>) => {
        setValues((current) => ({ ...current, ...changes }))
        setErrors((current) => {
            const remaining = Object.entries(current).filter(([field]) => !(field in changes))
            return Object.fromEntries(remaining)
        })
    }

    const onSubmit = async () => {
        // 1. Validation : on s'arrête s'il y a au moins une erreur
        const newErrors = validateRecipeForm(values)
        setErrors(newErrors)
        if (Object.keys(newErrors).length > 0) return

        setSaving(true)
        try {
            // 2. La photo est copiée dans le dossier permanent de l'app
            const image = await savePhoto(values.image)
            const input = { ...toRecipeInput(values), image }

            // 3. Modification ou création dans le store
            if (recipe) {
                updateRecipe(userId, { ...input, id: recipe.id })
                router.back()
            } else {
                const created = createRecipe(userId, input)
                router.replace({ pathname: "/my-recipes/recipe/[id]", params: { id: created.id } })
            }
        } catch {
            Alert.alert("Recette", "La recette n'a pas pu être enregistrée. Réessaie.")
            setSaving(false)
        }
    }

    return <AppLayout title={recipe ? "Modifier la recette" : "Nouvelle recette"} showBack>
        <OrganismPhotoPicker photo={values.image} onChange={(image) => onChange({ image })} />
        <MoleculeField
            label="Titre"
            value={values.title}
            error={errors.title}
            onChangeText={(title) => onChange({ title })}
        />

        {/* Catégorie et difficulté : choix avec des boutons */}
        <View style={styles.group}>
            <AtomText text="Catégorie" variant="label" />
            <View style={styles.chips}>
                {categories.map((category) => <AtomChip
                    key={category}
                    text={categoryInfo[category].label}
                    selected={values.category === category}
                    onPress={() => onChange({ category })}
                />)}
            </View>
        </View>
        <View style={styles.group}>
            <AtomText text="Difficulté" variant="label" />
            <View style={styles.chips}>
                {difficulties.map((difficulty) => <AtomChip
                    key={difficulty}
                    text={difficultyLabel[difficulty]}
                    selected={values.difficulty === difficulty}
                    onPress={() => onChange({ difficulty })}
                />)}
            </View>
        </View>

        {/* Durée et nombre de personnes sur la même ligne */}
        <View style={styles.row}>
            <View style={styles.flex}>
                <MoleculeField
                    label="Durée (min)"
                    value={values.durationMin}
                    error={errors.durationMin}
                    keyboardType="number-pad"
                    onChangeText={(durationMin) => onChange({ durationMin })}
                />
            </View>
            <View style={styles.flex}>
                <MoleculeField
                    label="Personnes (1 à 8)"
                    value={values.servings}
                    error={errors.servings}
                    keyboardType="number-pad"
                    onChangeText={(servings) => onChange({ servings })}
                />
            </View>
        </View>

        <OrganismIngredientsForm
            ingredients={values.ingredients}
            error={errors.ingredients}
            onChange={(ingredients) => onChange({ ingredients })}
        />
        <OrganismStepsForm
            steps={values.steps}
            error={errors.steps}
            onChange={(steps) => onChange({ steps })}
        />

        {/* Rappel en bas, car les champs en erreur peuvent être plus haut dans l'écran */}
        {Object.keys(errors).length > 0
            ? <AtomText text="Corrige les champs en rouge avant d'enregistrer." variant="label" color={colors.danger} />
            : null
        }
        <AtomButton text="Enregistrer" icon="checkmark" loading={saving} onPress={onSubmit} />
    </AppLayout>
}

const styles = StyleSheet.create({
    group: { gap: spacing.sm },
    chips: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
    row: { flexDirection: "row", gap: spacing.md },
    flex: { flex: 1 },
})

export default RecipeFormScreen
