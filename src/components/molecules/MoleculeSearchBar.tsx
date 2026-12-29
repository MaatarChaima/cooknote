import AtomIconButton from "@/components/atoms/AtomIconButton"
import AtomInput from "@/components/atoms/AtomInput"
import { useTheme } from "@/hooks/useTheme"
import { Ionicons } from "@expo/vector-icons"
import { StyleSheet, View } from "react-native"

type MoleculeSearchBarProps = {
    value: string
    onChangeText: (text: string) => void
    placeholder: string
}

// Barre de recherche avec une loupe et un bouton pour effacer le texte
function MoleculeSearchBar(props: MoleculeSearchBarProps) {
    const { value, onChangeText, placeholder } = props
    const { colors } = useTheme()

    return <View>
        <AtomInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            accessibilityLabel={placeholder}
            autoCorrect={false}
            returnKeyType="search"
            style={styles.input}
        />
        <Ionicons name="search" size={20} color={colors.muted} style={styles.icon} />
        {value !== "" ? <View style={styles.clear}>
            <AtomIconButton icon="close-circle" label="Effacer la recherche" color={colors.muted} onPress={() => onChangeText("")} />
        </View> : null}
    </View>
}

const styles = StyleSheet.create({
    input: { paddingLeft: 42, paddingRight: 48 },
    icon: { position: "absolute", left: 12, top: 14 },
    clear: { position: "absolute", right: 2, top: 2 },
})

export default MoleculeSearchBar
