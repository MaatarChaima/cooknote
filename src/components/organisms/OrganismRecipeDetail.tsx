import AtomBadge from "@/components/atoms/AtomBadge"
import AtomButton from "@/components/atoms/AtomButton"
import AtomIconButton from "@/components/atoms/AtomIconButton"
import AtomRecipeImage from "@/components/atoms/AtomRecipeImage"
import AtomText from "@/components/atoms/AtomText"
import MoleculeServings from "@/components/molecules/MoleculeServings"
import OrganismQrModal from "@/components/organisms/OrganismQrModal"
import { categoryInfo, difficultyLabel } from "@/constants/categories"
import { useCurrentUserId } from "@/hooks/useCurrentUser"
import { useTheme } from "@/hooks/useTheme"
import { useFavoriteIds } from "@/hooks/useUserData"
import { useFavoritesStore } from "@/store/useFavoritesStore"
import { useShoppingStore } from "@/store/useShoppingStore"
import { radius, spacing } from "@/theme/theme"
import type { Recipe } from "@/types"
import { formatQuantity, scaleQuantity } from "@/utils/scaleQuantity"
import { router } from "expo-router"
import { useState } from "react"
import { Alert, StyleSheet, View } from "react-native"

type OrganismRecipeDetailProps = {
    recipe: Recipe
}

// Contenu complet d'une recette : image, infos, ingrédients et étapes
function OrganismRecipeDetail(props: OrganismRecipeDetailProps) {
    const { recipe } = props
    const { colors } = useTheme()
    const userId = useCurrentUserId()
    const isFavorite = useFavoriteIds().includes(recipe.id)
    const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)
    const addToShopping = useShoppingStore((state) => state.addRecipe)
    const [servings, setServings] = useState(recipe.servings)
    const [qrOpen, setQrOpen] = useState(false)

    // Ajoute les ingrédients avec les quantités affichées, puis propose d'ouvrir la liste
    const onAddToShopping = () => {
        addToShopping(userId, recipe, servings)
        Alert.alert("Liste de courses", `Les ingrédients de « ${recipe.title} » ont été ajoutés.`, [
            { text: "Continuer" },
            { text: "Voir la liste", onPress: () => router.navigate("/shopping") },
        ])
    }

    return <>
        <View style={styles.image}>
            <AtomRecipeImage image={recipe.image} width="100%" height={220} />
        </View>

        {/* Titre, partage et favori */}
        <View style={styles.row}>
            <AtomText text={recipe.title} variant="title" style={styles.flex} />
            <AtomIconButton icon="qr-code-outline" label="Partager avec un QR code" onPress={() => setQrOpen(true)} />
            <AtomIconButton
                icon={isFavorite ? "heart" : "heart-outline"}
                label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
                color={colors.danger}
                onPress={() => toggleFavorite(userId, recipe.id)}
            />
        </View>

        {/* Catégorie, difficulté et durée */}
        <View style={styles.badges}>
            <AtomBadge text={categoryInfo[recipe.category].label} icon={categoryInfo[recipe.category].icon} />
            <AtomBadge text={difficultyLabel[recipe.difficulty]} icon="speedometer-outline" />
            <AtomBadge text={`${recipe.durationMin} min`} icon="time-outline" />
        </View>

        {/* Ingrédients : les quantités sont recalculées à l'affichage, la recette n'est pas modifiée */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.row}>
                <AtomText text="Ingrédients" variant="subtitle" style={styles.flex} />
                <MoleculeServings value={servings} onChange={setServings} />
            </View>
            {recipe.ingredients.map((ingredient, index) => <View key={index} style={styles.ingredient}>
                <AtomText text={ingredient.name} style={styles.flex} />
                <AtomText
                    text={formatQuantity(scaleQuantity(ingredient.quantity, recipe.servings, servings), ingredient.unit)}
                    variant="label"
                />
            </View>)}
        </View>
        <AtomButton text="Ajouter à ma liste de courses" icon="cart-outline" onPress={onAddToShopping} />

        {/* Étapes numérotées */}
        <View style={styles.steps}>
            <AtomText text="Préparation" variant="subtitle" />
            {recipe.steps.map((step, index) => <View key={index} style={styles.step}>
                <View style={[styles.number, { backgroundColor: colors.primary }]}>
                    <AtomText text={String(index + 1)} variant="label" color={colors.onPrimary} />
                </View>
                <AtomText text={step} style={styles.flex} />
            </View>)}
        </View>

        <OrganismQrModal visible={qrOpen} recipe={recipe} onClose={() => setQrOpen(false)} />
    </>
}

const styles = StyleSheet.create({
    image: { borderRadius: radius.lg, overflow: "hidden" },
    row: { flexDirection: "row", alignItems: "center" },
    flex: { flex: 1 },
    badges: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
    card: { borderWidth: 1, borderRadius: radius.md, padding: spacing.lg, gap: spacing.sm },
    ingredient: { flexDirection: "row", gap: spacing.md, paddingVertical: spacing.xs },
    steps: { gap: spacing.md },
    step: { flexDirection: "row", gap: spacing.md },
    number: { width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center" },
})

export default OrganismRecipeDetail
