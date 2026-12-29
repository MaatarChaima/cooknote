import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import MoleculeField from "@/components/molecules/MoleculeField"
import MoleculeRatingStars from "@/components/molecules/MoleculeRatingStars"
import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import OrganismPhotoPicker from "@/components/organisms/OrganismPhotoPicker"
import OrganismRecipePicker from "@/components/organisms/OrganismRecipePicker"
import AppLayout from "@/components/templates/AppLayout"
import { useCatalogue } from "@/hooks/useCatalogue"
import { useCurrentUserId } from "@/hooks/useCurrentUser"
import { useTheme } from "@/hooks/useTheme"
import { useMyRecipes } from "@/hooks/useUserData"
import { useJournalStore } from "@/store/useJournalStore"
import { radius, spacing } from "@/theme/theme"
import { formatDate } from "@/utils/dates"
import { savePhoto } from "@/utils/photos"
import DateTimePicker from "@react-native-community/datetimepicker"
import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { Alert, StyleSheet, View } from "react-native"

type FormErrors = { recipe: string, photo: string, rating: string }

const noErrors: FormErrors = { recipe: "", photo: "", rating: "" }

// Nouvelle entrée du carnet : recette, photo, date, note et commentaire
function JournalFormScreen() {
    // La recette choisie est un paramètre de navigation :
    // il est rempli par la liste (setParams) ou par l'écran de scan (dismissTo)
    const { recipeId } = useLocalSearchParams<{ recipeId?: string }>()
    const { colors } = useTheme()
    const userId = useCurrentUserId()
    const { catalogue, status, error, loadCatalogue } = useCatalogue()
    const recipes = [...useMyRecipes(), ...catalogue]
    const recipe = recipes.find((item) => item.id === recipeId)
    const addEntry = useJournalStore((state) => state.addEntry)

    const [photo, setPhoto] = useState("")
    const [date, setDate] = useState(new Date())
    const [rating, setRating] = useState(0)
    const [comment, setComment] = useState("")
    const [errors, setErrors] = useState<FormErrors>(noErrors)
    const [pickerOpen, setPickerOpen] = useState(false)
    const [calendarOpen, setCalendarOpen] = useState(false)
    const [saving, setSaving] = useState(false)

    const onSubmit = async () => {
        // 1. Validation (le commentaire est facultatif)
        setErrors({
            recipe: recipe ? "" : "Choisis une recette.",
            photo: photo !== "" ? "" : "Ajoute une photo.",
            rating: rating > 0 ? "" : "Donne une note de 1 à 5.",
        })
        if (!recipe || photo === "" || rating === 0) return

        setSaving(true)
        try {
            // 2. La photo est copiée dans le dossier permanent, puis l'entrée est enregistrée
            const fileName = await savePhoto(photo)
            addEntry(userId, {
                recipeId: recipe.id,
                recipeTitle: recipe.title,
                photo: fileName,
                date: date.toISOString(),
                rating,
                comment: comment.trim(),
            })
            router.back()
        } catch {
            Alert.alert("Carnet", "L'entrée n'a pas pu être enregistrée. Réessaie.")
            setSaving(false)
        }
    }

    return <AppLayout title="Nouvelle entrée" showBack>
        {/* Choix de la recette : dans une liste ou avec un QR code */}
        <View style={styles.group}>
            <AtomText text="Recette réalisée" variant="label" />
            <View style={[styles.box, {
                backgroundColor: colors.card,
                borderColor: errors.recipe !== "" && !recipe ? colors.danger : colors.border,
            }]}>
                <AtomText
                    text={recipe?.title ?? "Aucune recette choisie"}
                    color={recipe ? colors.text : colors.muted}
                />
            </View>
            <AtomText text={recipe ? "" : errors.recipe} variant="caption" color={colors.danger} />
            {status === "error"
                ? <MoleculeStateMessage type="error" text={error} onAction={loadCatalogue} />
                : <View style={styles.row}>
                    <View style={styles.flex}>
                        <AtomButton
                            text="Choisir"
                            icon="list"
                            type="outline"
                            loading={status !== "success"}
                            onPress={() => setPickerOpen(true)}
                        />
                    </View>
                    <View style={styles.flex}>
                        <AtomButton text="Scanner" icon="qr-code" type="outline" onPress={() => router.push("/scan")} />
                    </View>
                </View>
            }
        </View>

        <OrganismPhotoPicker
            photo={photo}
            error={photo === "" ? errors.photo : ""}
            onChange={setPhoto}
        />

        {/* Date : aujourd'hui par défaut, les dates futures sont interdites */}
        <View style={styles.group}>
            <AtomText text="Date" variant="label" />
            <AtomButton
                text={formatDate(date.toISOString())}
                icon="calendar-outline"
                type="outline"
                onPress={() => setCalendarOpen(true)}
            />
            {calendarOpen ? <DateTimePicker
                value={date}
                mode="date"
                maximumDate={new Date()}
                onValueChange={(_event, newDate) => {
                    setCalendarOpen(false)
                    setDate(newDate)
                }}
                onDismiss={() => setCalendarOpen(false)}
            /> : null}
        </View>

        <View style={styles.group}>
            <AtomText text="Note" variant="label" />
            <MoleculeRatingStars rating={rating} size={32} onChange={setRating} />
            <AtomText text={rating === 0 ? errors.rating : ""} variant="caption" color={colors.danger} />
        </View>

        <MoleculeField label="Commentaire" value={comment} onChangeText={setComment} multiline />
        <AtomButton text="Enregistrer" icon="checkmark" loading={saving} onPress={onSubmit} />

        <OrganismRecipePicker
            visible={pickerOpen}
            recipes={recipes}
            onClose={() => setPickerOpen(false)}
            onSelect={(selected) => {
                router.setParams({ recipeId: selected.id })
                setPickerOpen(false)
            }}
        />
    </AppLayout>
}

const styles = StyleSheet.create({
    group: { gap: spacing.sm },
    box: { borderWidth: 1, borderRadius: radius.md, padding: spacing.md },
    row: { flexDirection: "row", gap: spacing.md },
    flex: { flex: 1 },
})

export default JournalFormScreen
