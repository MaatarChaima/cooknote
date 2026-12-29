import { getPhotoUri } from "@/utils/photos"
import type { ImageSource } from "expo-image"

// Images du catalogue : React Native doit connaître les fichiers à l'avance,
// donc chaque nom du JSON est associé à un require
const catalogueImages: Record<string, number> = {
    "pates-thon.jpg": require("@/assets/recipes/pates-thon.jpg"),
    "chakchouka.jpg": require("@/assets/recipes/chakchouka.jpg"),
    "riz-poulet.jpg": require("@/assets/recipes/riz-poulet.jpg"),
    "lentilles.jpg": require("@/assets/recipes/lentilles.jpg"),
    "pizza-poele.jpg": require("@/assets/recipes/pizza-poele.jpg"),
    "salade-tunisienne.jpg": require("@/assets/recipes/salade-tunisienne.jpg"),
    "soupe-legumes.jpg": require("@/assets/recipes/soupe-legumes.jpg"),
    "brik-oeuf.jpg": require("@/assets/recipes/brik-oeuf.jpg"),
    "houmous.jpg": require("@/assets/recipes/houmous.jpg"),
    "crepes.jpg": require("@/assets/recipes/crepes.jpg"),
    "mousse-chocolat.jpg": require("@/assets/recipes/mousse-chocolat.jpg"),
    "gateau-yaourt.jpg": require("@/assets/recipes/gateau-yaourt.jpg"),
    "salade-fruits.jpg": require("@/assets/recipes/salade-fruits.jpg"),
    "tarte-pommes.jpg": require("@/assets/recipes/tarte-pommes.jpg"),
    "omelette.jpg": require("@/assets/recipes/omelette.jpg"),
    "porridge.jpg": require("@/assets/recipes/porridge.jpg"),
    "pain-perdu.jpg": require("@/assets/recipes/pain-perdu.jpg"),
    "smoothie-bowl.jpg": require("@/assets/recipes/smoothie-bowl.jpg"),
    "sandwich-thon.jpg": require("@/assets/recipes/sandwich-thon.jpg"),
    "frites-four.jpg": require("@/assets/recipes/frites-four.jpg"),
    "wrap-poulet.jpg": require("@/assets/recipes/wrap-poulet.jpg"),
    "popcorn.jpg": require("@/assets/recipes/popcorn.jpg"),
}

// Renvoie l'image du catalogue, la photo de l'utilisateur, ou null s'il n'y en a pas
export function getImageSource(image: string): ImageSource | number | null {
    if (image === "") return null
    return catalogueImages[image] ?? { uri: getPhotoUri(image) }
}
