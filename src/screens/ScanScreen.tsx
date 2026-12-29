import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import OrganismCamera from "@/components/organisms/OrganismCamera"
import AppLayout from "@/components/templates/AppLayout"
import { useTheme } from "@/hooks/useTheme"
import { useMyRecipes } from "@/hooks/useUserData"
import { useRecipesStore } from "@/store/useRecipesStore"
import { spacing } from "@/theme/theme"
import { getErrorMessage } from "@/utils/errors"
import { readRecipeQr } from "@/utils/recipeQr"
import { router } from "expo-router"
import { useRef, useState } from "react"
import { StyleSheet, View } from "react-native"
import { type TargetBarcodeFormat, useBarcodeScannerOutput } from "react-native-vision-camera-barcode-scanner"

// Constante en dehors du composant : le scanner n'est pas recréé à chaque rendu
const QR_ONLY: TargetBarcodeFormat[] = ["qr-code"]

// Écran de scan, ouvert en modale depuis « Nouvelle entrée »
function ScanScreen() {
    const { colors } = useTheme()
    const myRecipes = useMyRecipes()
    const fetchRecipe = useRecipesStore((state) => state.fetchRecipe)
    const [checking, setChecking] = useState(false)
    const [error, setError] = useState("")

    // La caméra lit le même QR code plusieurs fois par seconde :
    // ce verrou garde seulement la première lecture
    const locked = useRef(false)

    const onQrScanned = async (text: string) => {
        if (locked.current) return
        locked.current = true
        setChecking(true)

        try {
            // 1. Le QR code doit avoir le format cooknote://recipe/{id}
            const recipeId = readRecipeQr(text)
            if (recipeId === null) throw new Error("Ce QR code n'est pas une recette CookNote.")

            // 2. La recette doit exister, sinon RecipeNotFoundError est lancée
            const isMine = myRecipes.some((recipe) => recipe.id === recipeId)
            if (!isMine) await fetchRecipe(recipeId)

            // 3. Retour au formulaire, qui reçoit l'id de la recette
            router.dismissTo({ pathname: "/journal/new", params: { recipeId } })
        } catch (scanError) {
            setError(getErrorMessage(scanError))
        } finally {
            setChecking(false)
        }
    }

    // Enlève le verrou pour lire un autre QR code
    const onScanAgain = () => {
        locked.current = false
        setError("")
    }

    const scannerOutput = useBarcodeScannerOutput({
        barcodeFormats: QR_ONLY,
        onBarcodeScanned: (barcodes) => {
            const text = barcodes[0]?.rawValue
            if (text) onQrScanned(text)
        },
        onError: () => setError("Le scanner ne répond pas."),
    })

    return <AppLayout title="Scanner une recette" behavior="fixed">
        {error !== ""
            ? <MoleculeStateMessage type="error" text={error} actionText="Scanner à nouveau" onAction={onScanAgain} />
            : <OrganismCamera output={scannerOutput} isActive={!checking} />
        }
        <View style={styles.bottom}>
            <AtomText
                text={checking ? "Vérification de la recette…" : "Place le QR code de la recette devant la caméra."}
                color={colors.muted}
                style={styles.text}
            />
            <AtomButton text="Annuler" type="outline" onPress={() => router.back()} />
        </View>
    </AppLayout>
}

const styles = StyleSheet.create({
    bottom: { gap: spacing.md, paddingVertical: spacing.lg },
    text: { textAlign: "center" },
})

export default ScanScreen
