import { Redirect } from "expo-router"

// Adresse inconnue (ex. lien cooknote:// ouvert depuis une autre app) : retour à l'accueil
export default function NotFound() {
    return <Redirect href="/" />
}
