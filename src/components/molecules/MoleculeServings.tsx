import AtomIconButton from "@/components/atoms/AtomIconButton"
import AtomText from "@/components/atoms/AtomText"
import { useTheme } from "@/hooks/useTheme"
import { StyleSheet, View } from "react-native"

const MIN = 1
const MAX = 8

type MoleculeServingsProps = {
    value: number
    onChange: (value: number) => void
}

// Sélecteur du nombre de personnes, de 1 à 8
function MoleculeServings(props: MoleculeServingsProps) {
    const { value, onChange } = props
    const { colors } = useTheme()

    return <View style={styles.row}>
        <AtomIconButton
            icon="remove-circle"
            label="Moins de personnes"
            color={colors.primary}
            disabled={value <= MIN}
            onPress={() => onChange(value - 1)}
        />
        <AtomText text={`${value} pers.`} variant="label" style={styles.value} />
        <AtomIconButton
            icon="add-circle"
            label="Plus de personnes"
            color={colors.primary}
            disabled={value >= MAX}
            onPress={() => onChange(value + 1)}
        />
    </View>
}

const styles = StyleSheet.create({
    row: { flexDirection: "row", alignItems: "center" },
    value: { minWidth: 56, textAlign: "center" },
})

export default MoleculeServings
