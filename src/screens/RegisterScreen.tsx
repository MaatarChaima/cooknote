import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import MoleculeField from "@/components/molecules/MoleculeField"
import AppLayout from "@/components/templates/AppLayout"
import { useTheme } from "@/hooks/useTheme"
import { useAuthStore } from "@/store/useAuthStore"
import { validateConfirmation, validateEmail, validateName, validatePassword } from "@/utils/validators"
import { useEffect, useState } from "react"
import { useShallow } from "zustand/react/shallow"

type FormValues = {
    name: string
    email: string
    password: string
    confirmation: string
}

const emptyForm: FormValues = { name: "", email: "", password: "", confirmation: "" }

// Calcule le message d'erreur de chaque champ
function validate(values: FormValues): FormValues {
    return {
        name: validateName(values.name),
        email: validateEmail(values.email),
        password: validatePassword(values.password),
        confirmation: validateConfirmation(values.password, values.confirmation),
    }
}

// Écran Inscription
function RegisterScreen() {
    const { colors } = useTheme()
    const [values, setValues] = useState<FormValues>(emptyForm)
    const [errors, setErrors] = useState<FormValues>(emptyForm)
    const { register, status, error, resetStatus } = useAuthStore(useShallow((state) => ({
        register: state.register,
        status: state.status,
        error: state.error,
        resetStatus: state.resetStatus,
    })))

    // Nettoyage : l'erreur disparaît quand on quitte l'écran
    useEffect(() => resetStatus, [resetStatus])

    // Modifie un champ et efface son message d'erreur
    const onChange = (field: keyof FormValues, text: string) => {
        setValues((current) => ({ ...current, [field]: text }))
        setErrors((current) => ({ ...current, [field]: "" }))
    }

    // Vérifie un seul champ quand l'utilisateur le quitte
    const onBlur = (field: keyof FormValues) => {
        setErrors((current) => ({ ...current, [field]: validate(values)[field] }))
    }

    // Vérifie tous les champs, puis crée le compte s'il n'y a aucune erreur
    const onSubmit = () => {
        const newErrors = validate(values)
        setErrors(newErrors)
        const isValid = Object.values(newErrors).every((message) => message === "")
        if (isValid) register(values.name, values.email, values.password)
    }

    return <AppLayout title="Créer un compte" showBack>
        <MoleculeField
            label="Nom"
            value={values.name}
            error={errors.name}
            onChangeText={(text) => onChange("name", text)}
            onBlur={() => onBlur("name")}
        />
        <MoleculeField
            label="Email"
            value={values.email}
            error={errors.email}
            onChangeText={(text) => onChange("email", text)}
            onBlur={() => onBlur("email")}
            placeholder="nom@exemple.com"
            keyboardType="email-address"
            autoCapitalize="none"
        />
        <MoleculeField
            label="Mot de passe (8 caractères minimum)"
            value={values.password}
            error={errors.password}
            onChangeText={(text) => onChange("password", text)}
            onBlur={() => onBlur("password")}
            isPassword
            autoCapitalize="none"
        />
        <MoleculeField
            label="Confirmer le mot de passe"
            value={values.confirmation}
            error={errors.confirmation}
            onChangeText={(text) => onChange("confirmation", text)}
            onBlur={() => onBlur("confirmation")}
            isPassword
            autoCapitalize="none"
        />
        {/* Erreur du store, ex. email déjà utilisé */}
        <AtomText text={error} variant="label" color={colors.danger} />
        <AtomButton text="S'inscrire" loading={status === "loading"} onPress={onSubmit} />
    </AppLayout>
}

export default RegisterScreen
