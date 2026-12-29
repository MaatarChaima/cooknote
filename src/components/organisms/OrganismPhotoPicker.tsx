import AtomButton from "@/components/atoms/AtomButton"
import AtomRecipeImage from "@/components/atoms/AtomRecipeImage"
import AtomText from "@/components/atoms/AtomText"
import OrganismCamera from "@/components/organisms/OrganismCamera"
import { useTheme } from "@/hooks/useTheme"
import { radius, spacing } from "@/theme/theme"
import * as ImagePicker from "expo-image-picker"
import { useState } from "react"
import { Alert, Modal, StyleSheet, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { usePhotoOutput } from "react-native-vision-camera"

type OrganismPhotoPickerProps = {
    photo: string
    error?: string
    onChange: (photo: string) => void
}

// Contenu de la fenêtre caméra : l'aperçu et le bouton pour prendre la photo
function PhotoCamera(props: { onPhotoTaken: (uri: string) => void, onClose: () => void }) {
    const { onPhotoTaken, onClose } = props
    const photoOutput = usePhotoOutput({ containerFormat: "jpeg", quality: 0.8 })
    const [capturing, setCapturing] = useState(false)

    // Prend la photo : VisionCamera l'écrit dans un fichier temporaire
    const onCapture = async () => {
        setCapturing(true)
        try {
            const file = await photoOutput.capturePhotoToFile({}, {})
            onPhotoTaken(`file://${file.filePath}`)
        } catch {
            Alert.alert("Photo", "La photo n'a pas pu être prise. Réessaie.")
        } finally {
            setCapturing(false)
        }
    }

    return <>
        <OrganismCamera output={photoOutput} />
        <AtomButton text="Prendre la photo" icon="camera" loading={capturing} onPress={onCapture} />
        <AtomButton text="Annuler" type="outline" onPress={onClose} />
    </>
}

// Choix d'une photo : caméra ou galerie, avec un aperçu
function OrganismPhotoPicker(props: OrganismPhotoPickerProps) {
    const { photo, error = "", onChange } = props
    const { colors } = useTheme()
    const insets = useSafeAreaInsets()
    const [cameraOpen, setCameraOpen] = useState(false)

    // Ouvre la galerie ; si l'utilisateur annule, la photo ne change pas
    const onOpenGallery = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], quality: 0.8 })
        const asset = result.assets?.[0]
        if (asset) onChange(asset.uri)
    }

    return <View style={styles.container}>
        <AtomText text="Photo" variant="label" />
        <View style={styles.preview}>
            <AtomRecipeImage image={photo} width="100%" height={180} />
        </View>
        <AtomText text={error} variant="caption" color={colors.danger} />

        {/* Les deux sources possibles */}
        <View style={styles.row}>
            <View style={styles.flex}>
                <AtomButton text="Caméra" icon="camera-outline" type="outline" onPress={() => setCameraOpen(true)} />
            </View>
            <View style={styles.flex}>
                <AtomButton text="Galerie" icon="images-outline" type="outline" onPress={onOpenGallery} />
            </View>
        </View>

        {/* Fenêtre plein écran de la caméra */}
        <Modal visible={cameraOpen} animationType="slide" onRequestClose={() => setCameraOpen(false)}>
            <View style={[styles.modal, {
                backgroundColor: colors.background,
                paddingTop: insets.top + spacing.lg,
                paddingBottom: insets.bottom + spacing.lg,
            }]}>
                <PhotoCamera
                    onClose={() => setCameraOpen(false)}
                    onPhotoTaken={(uri) => {
                        onChange(uri)
                        setCameraOpen(false)
                    }}
                />
            </View>
        </Modal>
    </View>
}

const styles = StyleSheet.create({
    container: { gap: spacing.sm },
    preview: { borderRadius: radius.md, overflow: "hidden" },
    row: { flexDirection: "row", gap: spacing.md },
    flex: { flex: 1 },
    modal: { flex: 1, gap: spacing.md, paddingHorizontal: spacing.lg },
})

export default OrganismPhotoPicker
