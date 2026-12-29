import { createMMKV } from "react-native-mmkv"
import { createJSONStorage, type StateStorage } from "zustand/middleware"

// Fichier MMKV de l'application (stockage clé / valeur sur le téléphone)
const mmkv = createMMKV({ id: "cooknote" })

// Adaptateur : traduit les fonctions attendues par Zustand en fonctions MMKV
const mmkvStorage: StateStorage = {
    setItem: (name, value) => mmkv.set(name, value),
    getItem: (name) => mmkv.getString(name) ?? null,
    removeItem: (name) => {
        mmkv.remove(name)
    },
}

// Utilisé par le middleware persist de tous les stores (conversion en JSON)
// La fonction est générique pour garder le bon type dans chaque store
export function createStorage<T>() {
    return createJSONStorage<T>(() => mmkvStorage)
}
