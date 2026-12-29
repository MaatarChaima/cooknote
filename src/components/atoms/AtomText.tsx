import { useTheme } from "@/hooks/useTheme"
import { typography, type TextVariant } from "@/theme/theme"
import { type StyleProp, Text, type TextStyle } from "react-native"

type AtomTextProps = {
    text: string
    variant?: TextVariant
    color?: string
    style?: StyleProp<TextStyle>
}

// Texte de base : applique la typographie et la couleur du thème
function AtomText(props: AtomTextProps) {
    const { text, variant = "body", color, style } = props
    const { colors } = useTheme()

    // Rien à afficher si le texte est vide (ex. pas de message d'erreur)
    if (text === "") return null
    return <Text style={[typography[variant], { color: color ?? colors.text }, style]}>{text}</Text>
}

export default AtomText
