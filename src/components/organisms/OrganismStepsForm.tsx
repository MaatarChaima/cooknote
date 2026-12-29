import AtomButton from "@/components/atoms/AtomButton"
import AtomIconButton from "@/components/atoms/AtomIconButton"
import AtomInput from "@/components/atoms/AtomInput"
import AtomText from "@/components/atoms/AtomText"
import { useTheme } from "@/hooks/useTheme"
import { spacing } from "@/theme/theme"
import { StyleSheet, View } from "react-native"

type OrganismStepsFormProps = {
    steps: string[]
    error?: string
    onChange: (steps: string[]) => void
}

// Liste dynamique des étapes de préparation
function OrganismStepsForm(props: OrganismStepsFormProps) {
    const { steps, error = "", onChange } = props
    const { colors } = useTheme()

    const onAdd = () => onChange([...steps, ""])
    const onRemove = (index: number) => onChange(steps.filter((_, i) => i !== index))
    const onEdit = (index: number, text: string) => onChange(steps.map((step, i) => i === index ? text : step))

    return <View style={styles.container}>
        <AtomText text="Étapes" variant="subtitle" />
        {steps.map((step, index) => <View key={index} style={styles.row}>
            <AtomText text={`${index + 1}.`} variant="label" />
            <AtomInput
                value={step}
                onChangeText={(text) => onEdit(index, text)}
                placeholder="Décris cette étape"
                accessibilityLabel={`Étape ${index + 1}`}
                multiline
                style={styles.input}
            />
            <AtomIconButton
                icon="trash-outline"
                label={`Supprimer l'étape ${index + 1}`}
                color={colors.danger}
                onPress={() => onRemove(index)}
            />
        </View>)}
        <AtomText text={error} variant="caption" color={colors.danger} />
        <AtomButton text="Ajouter une étape" icon="add" type="outline" onPress={onAdd} />
    </View>
}

const styles = StyleSheet.create({
    container: { gap: spacing.sm },
    row: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
    input: { flex: 1, minWidth: 0, paddingVertical: spacing.md },
})

export default OrganismStepsForm
