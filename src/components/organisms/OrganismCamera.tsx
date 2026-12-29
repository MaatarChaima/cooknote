import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import { useAppActive } from "@/hooks/useAppActive"
import { useTheme } from "@/hooks/useTheme"
import { radius } from "@/theme/theme"
import { useEffect, useState } from "react"
import { Linking, StyleSheet, View } from "react-native"
import { Camera, type CameraOutput, useCameraDevice, useCameraPermission } from "react-native-vision-camera"

type OrganismCameraProps = {
    // Ce que la caméra produit : une photo ou la lecture d'un QR code
    output: CameraOutput
    isActive?: boolean
}

// Caméra VisionCamera avec gestion de la permission.
// Utilisée pour prendre une photo et pour scanner un QR code
function OrganismCamera(props: OrganismCameraProps) {
    const { output, isActive = true } = props
    const { colors } = useTheme()
    const { hasPermission, canRequestPermission, requestPermission } = useCameraPermission()
    const device = useCameraDevice("back")
    const appIsActive = useAppActive()
    const [error, setError] = useState("")

    // Demande la permission à l'ouverture si elle n'a jamais été demandée
    useEffect(() => {
        if (canRequestPermission) requestPermission()
    }, [canRequestPermission, requestPermission])

    // Permission refusée : message + lien vers les réglages du téléphone
    if (!hasPermission) {
        return <MoleculeStateMessage
            type="empty"
            icon="camera-outline"
            text="CookNote n'a pas accès à la caméra. Autorise-la dans les réglages pour prendre une photo ou scanner un QR code."
            actionText="Ouvrir les réglages"
            onAction={() => Linking.openSettings()}
        />
    }

    // Téléphone sans caméra, ou caméra utilisée par une autre application
    if (!device) return <MoleculeStateMessage type="error" text="Aucune caméra n'est disponible." />
    if (error !== "") {
        return <MoleculeStateMessage type="error" text={error} onAction={() => setError("")} />
    }

    return <View style={[styles.frame, { backgroundColor: colors.border }]}>
        <Camera
            style={StyleSheet.absoluteFill}
            device={device}
            outputs={[output]}
            isActive={isActive && appIsActive}
            onError={() => setError("La caméra ne répond pas.")}
        />
    </View>
}

const styles = StyleSheet.create({
    frame: { flex: 1, borderRadius: radius.lg, overflow: "hidden" },
})

export default OrganismCamera
