import { randomUUID } from "expo-crypto"
import { Directory, File, Paths } from "expo-file-system"

// Dossier permanent de l'app : contrairement au cache, il n'est pas vidé par le système
function getPhotosDirectory(): Directory {
    return new Directory(Paths.document, "photos")
}

// Une photo qui vient d'être prise a une URI complète (file://...).
// Une photo déjà enregistrée est représentée seulement par son nom de fichier
export function isTemporaryPhoto(photo: string): boolean {
    return photo.includes("://")
}

// Copie la photo temporaire dans le dossier permanent et renvoie son nom de fichier.
// On garde le nom et pas le chemin complet, car ce chemin peut changer après une mise à jour
export async function savePhoto(photo: string): Promise<string> {
    if (!isTemporaryPhoto(photo)) return photo

    const directory = getPhotosDirectory()
    directory.create({ intermediates: true, idempotent: true })

    const source = new File(photo)
    const fileName = `${randomUUID()}${source.extension || ".jpg"}`
    await source.copy(new File(directory, fileName))
    return fileName
}

// Reconstruit l'URI complète à partir du nom de fichier
export function getPhotoUri(photo: string): string {
    return isTemporaryPhoto(photo) ? photo : new File(getPhotosDirectory(), photo).uri
}

// Supprime une photo qui n'est plus utilisée
export function deletePhoto(photo: string): void {
    if (photo === "" || isTemporaryPhoto(photo)) return
    const file = new File(getPhotosDirectory(), photo)
    if (file.exists) file.delete()
}
