import AtomText from "@/components/atoms/AtomText"
import OrganismModal from "@/components/organisms/OrganismModal"
import { spacing } from "@/theme/theme"
import type { Recipe } from "@/types"
import { toRecipeQr } from "@/utils/recipeQr"
import { StyleSheet, View } from "react-native"
import QRCode from "react-native-qrcode-svg"

type OrganismQrModalProps = {
    visible: boolean
    recipe: Recipe
    onClose: () => void
}

// Affiche le QR code d'une recette : cooknote://recipe/{id}
function OrganismQrModal(props: OrganismQrModalProps) {
    const { visible, recipe, onClose } = props

    return <OrganismModal visible={visible} title="Partager la recette" onClose={onClose}>
        {/* Le fond reste blanc, même en thème sombre, pour que le QR code soit lisible */}
        <View style={styles.code}>
            <QRCode value={toRecipeQr(recipe.id)} size={200} />
        </View>
        <AtomText text={recipe.title} variant="label" style={styles.text} />
        <AtomText
            text="Scanne ce code depuis Carnet → Nouvelle entrée pour choisir cette recette."
            variant="caption"
            style={styles.text}
        />
    </OrganismModal>
}

const styles = StyleSheet.create({
    code: { alignSelf: "center", padding: spacing.lg, backgroundColor: "#FFFFFF" },
    text: { textAlign: "center" },
})

export default OrganismQrModal
