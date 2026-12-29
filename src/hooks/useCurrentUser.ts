import { useAuthStore } from "@/store/useAuthStore"

// Id de l'utilisateur connecté ("" dans la partie publique)
export function useCurrentUserId(): string {
    return useAuthStore((state) => state.sessionUserId ?? "")
}

// Compte de l'utilisateur connecté
export function useCurrentUser() {
    return useAuthStore((state) => state.users.find((user) => user.id === state.sessionUserId))
}
