// ===== Design system : couleurs, espacements et typographie =====

export type ThemeMode = "light" | "dark"

export type ThemeColors = {
    background: string
    card: string
    text: string
    muted: string
    border: string
    primary: string
    onPrimary: string
    accent: string
    danger: string
}

export const colors: Record<ThemeMode, ThemeColors> = {
    light: {
        background: "#F5F7F4",
        card: "#FFFFFF",
        text: "#17211B",
        muted: "#5C6B61",
        border: "#DCE3DD",
        primary: "#2F7D4F",
        onPrimary: "#FFFFFF",
        accent: "#E09600",
        danger: "#C0392B",
    },
    dark: {
        background: "#101613",
        card: "#1B241F",
        text: "#EFF4F0",
        muted: "#A3B2A8",
        border: "#314038",
        primary: "#6CC48D",
        onPrimary: "#0C1F14",
        accent: "#F4B942",
        danger: "#FF8A7A",
    },
}

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 } as const

export const radius = { sm: 8, md: 12, lg: 16, full: 999 } as const

// Styles de texte utilisés par AtomText
export const typography = {
    title: { fontSize: 24, fontWeight: "700" },
    subtitle: { fontSize: 18, fontWeight: "700" },
    body: { fontSize: 16, fontWeight: "400" },
    label: { fontSize: 14, fontWeight: "600" },
    caption: { fontSize: 13, fontWeight: "400" },
} as const

export type TextVariant = keyof typeof typography
