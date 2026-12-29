import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import MoleculeField from "@/components/molecules/MoleculeField"
import AppLayout from "@/components/templates/AppLayout"
import { useTheme } from "@/hooks/useTheme"
import { useAuthStore } from "@/store/useAuthStore"
import { spacing } from "@/theme/theme"
import { router } from "expo-router"
import { useEffect, useState } from "react"
import { StyleSheet, View } from "react-native"
import { useShallow } from "zustand/react/shallow"

// Écran Connexion
function LoginScreen() {
    const { colors } = useTheme()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const { login, status, error, resetStatus } = useAuthStore(useShallow((state) => ({
        login: state.login,
        status: state.status,
        error: state.error,
        resetStatus: state.resetStatus,
    })))

    // Nettoyage : l'erreur disparaît quand on quitte l'écran
    useEffect(() => resetStatus, [resetStatus])

    // Si la connexion réussit, sessionUserId change et la partie privée s'affiche toute seule
    const onSubmit = () => login(email, password)

    return <AppLayout>
        <View style={styles.content}>
            <AtomText text="CookNote" variant="title" color={colors.primary} style={styles.center} />
            <AtomText text="Connecte-toi pour retrouver tes recettes." color={colors.muted} style={styles.center} />
            <MoleculeField
                label="Email"
                value={email}
                onChangeText={setEmail}
                placeholder="nom@exemple.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
            />
            <MoleculeField
                label="Mot de passe"
                value={password}
                onChangeText={setPassword}
                isPassword
                autoCapitalize="none"
                onSubmitEditing={onSubmit}
            />
            <AtomText text={error} variant="label" color={colors.danger} />
            <AtomButton
                text="Se connecter"
                loading={status === "loading"}
                disabled={email === "" || password === ""}
                onPress={onSubmit}
            />
            <AtomButton text="Créer un compte" type="outline" onPress={() => router.push("/register")} />
        </View>
    </AppLayout>
}

const styles = StyleSheet.create({
    content: { flex: 1, justifyContent: "center", gap: spacing.lg },
    center: { textAlign: "center" },
})

export default LoginScreen
