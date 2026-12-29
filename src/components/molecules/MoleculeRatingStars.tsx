import { useTheme } from "@/hooks/useTheme"
import { Ionicons } from "@expo/vector-icons"
import { Pressable, StyleSheet, View } from "react-native"

type MoleculeRatingStarsProps = {
    rating: number
    size?: number
    // Sans onChange, les étoiles sont seulement affichées (lecture seule)
    onChange?: (rating: number) => void
}

// Note de 1 à 5 étoiles
function MoleculeRatingStars(props: MoleculeRatingStarsProps) {
    const { rating, size = 18, onChange } = props
    const { colors } = useTheme()

    return <View style={styles.row}>
        {[1, 2, 3, 4, 5].map((star) => <Pressable
            key={star}
            accessibilityLabel={`${star} sur 5`}
            disabled={!onChange}
            onPress={() => onChange?.(star)}
            style={onChange ? styles.touch : null}
        >
            <Ionicons name={star <= rating ? "star" : "star-outline"} size={size} color={colors.accent} />
        </Pressable>)}
    </View>
}

const styles = StyleSheet.create({
    row: { flexDirection: "row", gap: 2 },
    touch: { padding: 6 },
})

export default MoleculeRatingStars
