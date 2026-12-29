import AtomIconButton from "@/components/atoms/AtomIconButton"
import AtomInput from "@/components/atoms/AtomInput"
import AtomText from "@/components/atoms/AtomText"
import { useTheme } from "@/hooks/useTheme"
import { spacing } from "@/theme/theme"
import { useState } from "react"
import { StyleSheet, type TextInputProps, View } from "react-native"

type MoleculeFieldProps = TextInputProps & {
    label: string
    error?: string
    // true pour un mot de passe : ajoute le bouton Afficher / Masquer
    isPassword?: boolean
}

// Champ de formulaire complet : titre + saisie + message d'erreur
function MoleculeField(props: MoleculeFieldProps) {
    const { label, error = "", isPassword = false, ...inputProps } = props
    const { colors } = useTheme()
    const [visible, setVisible] = useState(false)

    return <View style={styles.container}>
        <AtomText text={label} variant="label" />
        <View>
            <AtomInput
                {...inputProps}
                accessibilityLabel={label}
                hasError={error !== ""}
                secureTextEntry={isPassword && !visible}
                style={[isPassword ? styles.passwordInput : null, inputProps.multiline ? styles.multiline : null]}
            />
            {isPassword ? <View style={styles.eye}>
                <AtomIconButton
                    icon={visible ? "eye-off-outline" : "eye-outline"}
                    label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                    color={colors.muted}
                    onPress={() => setVisible(!visible)}
                />
            </View> : null}
        </View>
        <AtomText text={error} variant="caption" color={colors.danger} />
    </View>
}

const styles = StyleSheet.create({
    container: { gap: spacing.xs },
    passwordInput: { paddingRight: 48 },
    multiline: { minHeight: 100, paddingTop: spacing.md, textAlignVertical: "top" },
    eye: { position: "absolute", right: 2, top: 2 },
})

export default MoleculeField
