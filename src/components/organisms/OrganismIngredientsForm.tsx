import AtomButton from "@/components/atoms/AtomButton"
import AtomIconButton from "@/components/atoms/AtomIconButton"
import AtomInput from "@/components/atoms/AtomInput"
import AtomText from "@/components/atoms/AtomText"
import { useTheme } from "@/hooks/useTheme"
import { spacing } from "@/theme/theme"
import type { IngredientField } from "@/utils/validators"
import { StyleSheet, View } from "react-native"

type OrganismIngredientsFormProps = {
    ingredients: IngredientField[]
    error?: string
    onChange: (ingredients: IngredientField[]) => void
}

// Liste dynamique d'ingrédients : on peut ajouter, modifier et supprimer des lignes
function OrganismIngredientsForm(props: OrganismIngredientsFormProps) {
    const { ingredients, error = "", onChange } = props
    const { colors } = useTheme()

    const onAdd = () => onChange([...ingredients, { name: "", quantity: "", unit: "" }])
    const onRemove = (index: number) => onChange(ingredients.filter((_, i) => i !== index))

    // Partial : on envoie seulement le champ modifié, les autres sont gardés
    const onEdit = (index: number, changes: Partial<IngredientField>) => {
        onChange(ingredients.map((item, i) => i === index ? { ...item, ...changes } : item))
    }

    return <View style={styles.container}>
        <AtomText text="Ingrédients" variant="subtitle" />
        {ingredients.map((item, index) => <View key={index} style={styles.row}>
            <AtomInput
                value={item.name}
                onChangeText={(name) => onEdit(index, { name })}
                placeholder="Nom"
                accessibilityLabel={`Nom de l'ingrédient ${index + 1}`}
                style={styles.name}
            />
            <AtomInput
                value={item.quantity}
                onChangeText={(quantity) => onEdit(index, { quantity })}
                placeholder="Qté"
                accessibilityLabel={`Quantité de l'ingrédient ${index + 1}`}
                keyboardType="decimal-pad"
                style={styles.small}
            />
            <AtomInput
                value={item.unit}
                onChangeText={(unit) => onEdit(index, { unit })}
                placeholder="Unité"
                accessibilityLabel={`Unité de l'ingrédient ${index + 1}`}
                autoCapitalize="none"
                style={styles.small}
            />
            <AtomIconButton
                icon="trash-outline"
                label={`Supprimer l'ingrédient ${index + 1}`}
                color={colors.danger}
                onPress={() => onRemove(index)}
            />
        </View>)}
        <AtomText text={error} variant="caption" color={colors.danger} />
        <AtomButton text="Ajouter un ingrédient" icon="add" type="outline" onPress={onAdd} />
    </View>
}

const styles = StyleSheet.create({
    container: { gap: spacing.sm },
    row: { flexDirection: "row", alignItems: "center", gap: spacing.xs },
    name: { flex: 1, minWidth: 0 },
    small: { width: 72, paddingHorizontal: spacing.sm },
})

export default OrganismIngredientsForm
