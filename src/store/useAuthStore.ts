import { createStorage } from "@/store/storage"
import type { Status, User } from "@/types"
import { getErrorMessage } from "@/utils/errors"
import { createSalt, hashPassword } from "@/utils/passwords"
import { randomUUID } from "expo-crypto"
import { create } from "zustand"
import { persist } from "zustand/middleware"

type State = {
    users: User[]
    // Id de l'utilisateur connecté, ou null si personne n'est connecté
    sessionUserId: string | null
    status: Status
    error: string
}

type Actions = {
    register: (name: string, email: string, password: string) => Promise<void>
    login: (email: string, password: string) => Promise<void>
    logout: () => void
    deleteAccount: (userId: string) => void
    resetStatus: () => void
}

// Même écriture pour tous les emails : " Ali@Mail.com " -> "ali@mail.com"
function normalizeEmail(email: string): string {
    return email.trim().toLowerCase()
}

export const useAuthStore = create<State & Actions>()(
    persist(
        (set, get) => ({
            users: [],
            sessionUserId: null,
            status: "idle",
            error: "",

            // Inscription : email unique, mot de passe hashé, puis connexion automatique
            register: async (name, email, password) => {
                set({ status: "loading", error: "" })
                try {
                    const cleanEmail = normalizeEmail(email)
                    if (get().users.some((user) => user.email === cleanEmail)) {
                        throw new Error("Cet email est déjà utilisé.")
                    }
                    const salt = createSalt()
                    const passwordHash = await hashPassword(password, salt)
                    const user: User = { id: randomUUID(), name: name.trim(), email: cleanEmail, salt, passwordHash }
                    set((state) => ({ users: [...state.users, user], sessionUserId: user.id, status: "success" }))
                } catch (error) {
                    set({ status: "error", error: getErrorMessage(error) })
                }
            },

            // Connexion : on hashe le mot de passe saisi et on compare les deux hash.
            // Le message est générique pour ne pas révéler si l'email existe
            login: async (email, password) => {
                set({ status: "loading", error: "" })
                try {
                    const user = get().users.find((item) => item.email === normalizeEmail(email))
                    const hash = await hashPassword(password, user?.salt ?? "")
                    if (!user || user.passwordHash !== hash) {
                        throw new Error("Identifiants incorrects.")
                    }
                    set({ sessionUserId: user.id, status: "success" })
                } catch (error) {
                    set({ status: "error", error: getErrorMessage(error) })
                }
            },

            logout: () => set({ sessionUserId: null, status: "idle", error: "" }),

            deleteAccount: (userId) => set((state) => ({
                users: state.users.filter((user) => user.id !== userId),
                sessionUserId: null,
                status: "idle",
                error: "",
            })),

            resetStatus: () => set({ status: "idle", error: "" }),
        }),
        {
            name: "auth",
            storage: createStorage(),
            // On enregistre les comptes et la session, pas l'état de chargement
            partialize: (state) => ({ users: state.users, sessionUserId: state.sessionUserId }),
        },
    ),
)
