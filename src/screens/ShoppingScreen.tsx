import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import MoleculeSegments from "@/components/molecules/MoleculeSegments"
import MoleculeShoppingRow from "@/components/molecules/MoleculeShoppingRow"
import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import AppLayout from "@/components/templates/AppLayout"
import { useCurrentUserId } from "@/hooks/useCurrentUser"
import { useTheme } from "@/hooks/useTheme"
import { useShoppingItems } from "@/hooks/useUserData"
import { selectShoppingCounter, useShoppingStore } from "@/store/useShoppingStore"
import { spacing } from "@/theme/theme"
import { groupByRecipe, mergeIngredients } from "@/utils/shopping"
import { useMemo, useState } from "react"
import { Alert, SectionList, StyleSheet, View } from "react-native"
import { useShallow } from "zustand/react/shallow"

type ViewMode = "byRecipe" | "merged"

// Onglet Courses : liste groupée par recette, ou ingrédients identiques regroupés
function ShoppingScreen() {
    const { colors } = useTheme()
    const userId = useCurrentUserId()
    const items = useShoppingItems()
    const [viewMode, setViewMode] = useState<ViewMode>("byRecipe")

    // Compteur dérivé, calculé par un sélecteur du store.
    // useShallow compare bought et total, car le sélecteur renvoie un nouvel objet à chaque fois
    const { bought, total } = useShoppingStore(useShallow(selectShoppingCounter(userId)))
    const { setChecked, removeChecked, clear } = useShoppingStore(useShallow((state) => ({
        setChecked: state.setChecked,
        removeChecked: state.removeChecked,
        clear: state.clear,
    })))

    // Transforme la liste d'articles en sections pour la SectionList
    const sections = useMemo(() => {
        if (viewMode === "byRecipe") return groupByRecipe(items)
        return [{ key: "all", title: "Tous les ingrédients", data: mergeIngredients(items) }]
    }, [items, viewMode])

    // Confirmation avant de tout vider
    const onClear = () => {
        Alert.alert("Vider la liste", "Tous les articles seront supprimés.", [
            { text: "Annuler", style: "cancel" },
            { text: "Tout vider", style: "destructive", onPress: () => clear(userId) },
        ])
    }

    // Liste vide : seulement un message
    if (total === 0) {
        return <AppLayout title="Courses" showProfile>
            <MoleculeStateMessage
                type="empty"
                icon="cart-outline"
                text="Ta liste est vide. Ajoute les ingrédients depuis le détail d'une recette."
            />
        </AppLayout>
    }

    return <AppLayout title="Courses" showProfile behavior="fixed">
        <View style={styles.top}>
            <AtomText text={`${bought} / ${total} articles achetés`} variant="label" color={colors.primary} />
            <MoleculeSegments
                options={[{ value: "byRecipe", label: "Par recette" }, { value: "merged", label: "Tout regroupé" }]}
                selected={viewMode}
                onChange={setViewMode}
            />
        </View>

        <SectionList
            sections={sections}
            keyExtractor={(row) => row.ids.join("-")}
            stickySectionHeadersEnabled={false}
            showsVerticalScrollIndicator={false}
            style={styles.list}
            renderSectionHeader={({ section }) => <AtomText
                text={section.title}
                variant="subtitle"
                style={styles.sectionTitle}
            />}
            renderItem={({ item }) => <MoleculeShoppingRow
                row={item}
                onToggle={() => setChecked(userId, item.ids, !item.checked)}
            />}
        />

        {/* Actions sur toute la liste */}
        <View style={styles.actions}>
            <View style={styles.flex}>
                <AtomButton
                    text="Supprimer cochés"
                    type="outline"
                    disabled={bought === 0}
                    onPress={() => removeChecked(userId)}
                />
            </View>
            <View style={styles.flex}>
                <AtomButton text="Tout vider" type="danger" onPress={onClear} />
            </View>
        </View>
    </AppLayout>
}

const styles = StyleSheet.create({
    top: { gap: spacing.md },
    list: { flex: 1 },
    sectionTitle: { marginTop: spacing.lg, marginBottom: spacing.xs },
    actions: { flexDirection: "row", gap: spacing.md, paddingVertical: spacing.md },
    flex: { flex: 1 },
})

export default ShoppingScreen
