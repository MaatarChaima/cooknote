# CookNote

Application mobile de recettes, liste de courses et carnet de cuisine. Elle fonctionne entièrement sur le téléphone, sans serveur.

| Découvrir | Détail | Courses |
|---|---|---|
| ![Découvrir](docs/captures/decouvrir.png) | ![Détail](docs/captures/detail.png) | ![Courses](docs/captures/courses.png) |

| Formulaire | Profil (thème sombre) |
|---|---|
| ![Formulaire](docs/captures/formulaire.png) | ![Profil](docs/captures/profil-sombre.png) |

## Fonctionnalités

- Inscription et connexion locales, avec mot de passe hashé (sel + SHA-256)
- Catalogue de 22 recettes dans 5 catégories, recherche, filtres et recette du jour
- Quantités recalculées selon le nombre de personnes
- Favoris et recettes personnelles (création, modification, suppression, photo)
- Liste de courses par recette, ou avec les ingrédients identiques regroupés
- Carnet de cuisine avec photo, date, note et commentaire
- Choix d'une recette par QR code, et QR code de partage pour chaque recette
- Thème clair ou sombre et statistiques
- Données séparées pour chaque compte

## Type de projet et technologies

Projet **Expo SDK 58** avec un *development build*, car MMKV et VisionCamera contiennent du code natif.

| Besoin | Bibliothèque |
|---|---|
| Langage | TypeScript (`strict` et `noUncheckedIndexedAccess`) |
| Navigation | Expo Router |
| État global | Zustand (`persist`, `useShallow`) |
| Stockage | react-native-mmkv |
| Caméra et scan QR | react-native-vision-camera et son module barcode-scanner |
| Galerie | expo-image-picker |
| Fichiers photo | expo-file-system |
| Hash du mot de passe | expo-crypto |
| Splash | expo-splash-screen |
| Tests | Jest (jest-expo) |

## Pourquoi Expo Router ?

- Chaque fichier du dossier `app/` est un écran : la navigation se lit directement dans l'arborescence.
- Les routes et leurs paramètres sont typés automatiquement (`typedRoutes`).
- `Stack.Protected` sépare simplement la partie publique et la partie privée.

## Architecture

```text
app/                  Navigation (Expo Router)
  (public)/           Connexion, Inscription
  (private)/
    (tabs)/           Découvrir, Mes recettes, Courses, Carnet
    profile, scan     Profil et scan QR (modale)
assets/               Catalogue JSON, images, icônes
src/
  components/         atoms, molecules, organisms, templates
  screens/            Contenu des écrans
  repositories/       Seul accès au catalogue JSON
  store/              Stores Zustand et adaptateur MMKV
  hooks/              Hooks personnalisés
  theme/              Couleurs, typographie, ThemeContext
  types/              Types métier
  utils/              Fonctions utilitaires et gardes de type
__tests__/            Tests unitaires
```

Les données suivent toujours le même chemin : **écran → store → repository** (catalogue) ou **écran → store → persist → MMKV** (données de l'utilisateur).

## Installation

Prérequis : Node.js 22.13 ou plus.

```bash
npm install
```

## Lancement sur Android

**Avec Android Studio** (émulateur ou téléphone branché en USB) :

```bash
npx expo run:android
```

**Avec EAS Build** (compilation en ligne, compte Expo gratuit) :

```bash
npx eas-cli@latest login
npx eas-cli@latest build --profile development --platform android
npx expo start
```

## Générer l'APK

```bash
npx eas-cli@latest build --profile preview --platform android
```

## Vérifications

```bash
npm run typecheck
npm run lint
npm test
```

## Répartition des tâches

Projet réalisé en monôme par **Chaima Maatar** : conception, développement, tests et documentation.
