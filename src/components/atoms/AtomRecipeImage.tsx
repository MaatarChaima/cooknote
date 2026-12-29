import { useTheme } from "@/hooks/useTheme"
import { getImageSource } from "@/utils/recipeImages"
import { Ionicons } from "@expo/vector-icons"
import { Image } from "expo-image"
import { type DimensionValue, StyleSheet, View } from "react-native"

type AtomRecipeImageProps = {
    image: string
    width: DimensionValue
    height: number
}

// Image d'une recette ou du carnet ; une icône est affichée s'il n'y a pas de photo
function AtomRecipeImage(props: AtomRecipeImageProps) {
    const { image, width, height } = props
    const { colors } = useTheme()
    const source = getImageSource(image)

    if (!source) {
        return <View style={[styles.placeholder, { width, height, backgroundColor: colors.border }]}>
            <Ionicons name="restaurant-outline" size={Math.min(height / 2, 56)} color={colors.muted} />
        </View>
    }
    return <Image source={source} style={{ width, height }} contentFit="cover" />
}

const styles = StyleSheet.create({
    placeholder: { alignItems: "center", justifyContent: "center" },
})

export default AtomRecipeImage
