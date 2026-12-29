import OrganismHeader from "@/components/organisms/OrganismHeader"
import { useTheme } from "@/hooks/useTheme"
import { spacing } from "@/theme/theme"
import { StatusBar } from "expo-status-bar"
import type { ReactNode } from "react"
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

type AppLayoutProps = {
    children: ReactNode
    title?: string
    showBack?: boolean
    showProfile?: boolean
    // scroll : contenu qui défile ; fixed : pour les écrans qui ont déjà une liste
    behavior?: "scroll" | "fixed"
}

// Modèle commun à tous les écrans : zone sûre, barre d'état, header, clavier et défilement
function AppLayout(props: AppLayoutProps) {
    const { children, title, showBack = false, showProfile = false, behavior = "scroll" } = props
    const { colors, mode } = useTheme()

    return <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
        <StatusBar style={mode === "dark" ? "light" : "dark"} />
        {title ? <OrganismHeader title={title} showBack={showBack} showProfile={showProfile} /> : null}

        {/* Le contenu remonte quand le clavier est ouvert */}
        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : "height"}>
            {behavior === "scroll"
                ? <ScrollView
                    contentContainerStyle={styles.scroll}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {children}
                </ScrollView>
                : <View style={styles.flex}>{children}</View>
            }
        </KeyboardAvoidingView>
    </SafeAreaView>
}

const styles = StyleSheet.create({
    screen: { flex: 1, paddingHorizontal: spacing.lg },
    flex: { flex: 1 },
    scroll: { flexGrow: 1, gap: spacing.lg, paddingBottom: spacing.xl },
})

export default AppLayout
