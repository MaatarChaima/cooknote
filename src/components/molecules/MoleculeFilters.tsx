import AtomChip from "@/components/atoms/AtomChip"
import { difficulties, difficultyLabel } from "@/constants/categories"
import { spacing } from "@/theme/theme"
import type { Difficulty } from "@/types"
import { ScrollView, StyleSheet } from "react-native"

const DURATIONS = [15, 30, 45]

type MoleculeFiltersProps = {
    difficulty: Difficulty | null
    maxDuration: number | null
    onChangeDifficulty: (difficulty: Difficulty | null) => void
    onChangeDuration: (duration: number | null) => void
}

// Filtres de recherche. Un deuxième appui sur un filtre le désactive (null = pas de filtre)
function MoleculeFilters(props: MoleculeFiltersProps) {
    const { difficulty, maxDuration, onChangeDifficulty, onChangeDuration } = props

    return <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        style={styles.scroll}
        contentContainerStyle={styles.content}
    >
        {difficulties.map((item) => <AtomChip
            key={item}
            text={difficultyLabel[item]}
            selected={difficulty === item}
            onPress={() => onChangeDifficulty(difficulty === item ? null : item)}
        />)}
        {DURATIONS.map((item) => <AtomChip
            key={item}
            text={`≤ ${item} min`}
            selected={maxDuration === item}
            onPress={() => onChangeDuration(maxDuration === item ? null : item)}
        />)}
    </ScrollView>
}

const styles = StyleSheet.create({
    scroll: { flexGrow: 0 },
    content: { gap: spacing.sm, paddingVertical: spacing.md },
})

export default MoleculeFilters
