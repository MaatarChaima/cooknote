import AtomText from "@/components/atoms/AtomText"
import { useTheme } from "@/hooks/useTheme"
import { radius } from "@/theme/theme"
import { Pressable, StyleSheet, View } from "react-native"

// Composant générique : T est l'union des valeurs possibles (ex. "favorites" | "mine")
type MoleculeSegmentsProps<T extends string> = {
    options: { value: T, label: string }[]
    selected: T
    onChange: (value: T) => void
}

// Deux (ou plus) boutons côte à côte pour changer de vue
function MoleculeSegments<T extends string>(props: MoleculeSegmentsProps<T>) {
    const { options, selected, onChange } = props
    const { colors } = useTheme()

    return <View style={[styles.container, { backgroundColor: colors.border }]}>
        {options.map((option) => {
            const isSelected = option.value === selected
            return <Pressable
                key={option.value}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                onPress={() => onChange(option.value)}
                style={[styles.segment, { backgroundColor: isSelected ? colors.card : "transparent" }]}
            >
                <AtomText text={option.label} variant="label" color={isSelected ? colors.text : colors.muted} />
            </Pressable>
        })}
    </View>
}

const styles = StyleSheet.create({
    container: { flexDirection: "row", padding: 4, borderRadius: radius.md },
    segment: { flex: 1, minHeight: 40, alignItems: "center", justifyContent: "center", borderRadius: radius.sm },
})

export default MoleculeSegments
