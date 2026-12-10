# Le Bestiaire du Lac Noir

Application Vue 3 réalisée pour l'évaluation de l'UE « Framework côté client » (EAFC Charlemagne).

Un vieux registre de cinéma d'épouvante devenu application : on consulte les créatures, on choisit ses favoris, on en bannit et on en invoque de nouvelles.

- **Application en ligne** : <https://bestiaire-lac-noir-cyan.vercel.app/#/>
- **Dépôt** : <https://github.com/JOODHAEWOOJAE/bestiaire-lac-noir>

## Fonctionnalités

### Obligatoires

- **Bestiaire** : les créatures affichées sous forme de cartes (nom, type, légende, PV, attaque, défense).
- **Favoris** : un bouton par carte ajoute ou retire la créature des favoris ; l'état est visible sur la carte.
- **Bannir** : supprime une créature du bestiaire (et donc aussi des favoris).
- **Résumé des favoris** : liste des favoris, nombre, PV totaux, attaque totale et attaque moyenne (une décimale, `0.0` sans favori). Chaque ligne permet de retirer un favori. Sans favori, un message remplace la liste.
- **Invocation** : un formulaire validé ajoute une nouvelle créature, puis ramène au bestiaire.
- **Deux routes** (`/` et `/invoquer`) avec une barre de navigation commune.
- **Mémoire durable** : créatures, favoris, invocations et bannissements survivent au rechargement.

### Facultatives

- Filtre par type de créature
- Tri par PV ou par attaque (croissant / décroissant)
- Nombre de favoris affiché dans la navigation
- Page « introuvable » pour une adresse inconnue
- Transition animée entre les écrans (désactivée si l'utilisateur préfère réduire les animations)
- Confirmation avant de bannir

## Stack

- [Vue 3](https://vuejs.org/) — Composition API, `<script setup>`, composants monofichiers
- [Vite](https://vite.dev/) — outil de compilation, alias `@` vers `src/`
- [Vue Router](https://router.vuejs.org/) — mode hash, vues chargées à la demande
- [Pinia](https://pinia.vuejs.org/) + [pinia-plugin-persistedstate](https://prazdevs.github.io/pinia-plugin-persistedstate/) — store partagé et sauvegarde dans le `localStorage`
- [Tailwind CSS 4](https://tailwindcss.com/) — via le plugin `@tailwindcss/vite`, thème (couleurs et polices) déclaré dans `src/main.css`
- Hébergement : [Vercel](https://vercel.com/), relié à la branche `main`

## Lancer le projet

Prérequis : Node.js `^22.18.0` ou `>=24.12.0`.

```sh
npm install
npm run dev       # serveur de développement
npm run build     # fichiers de production dans dist/
npm run preview   # tester la version de production en local
```

## Architecture

```
src/
├── main.js                     # createApp + Pinia (avec le plugin de persistance) + routeur
├── main.css                    # Tailwind, thème, ambiance (grain, vignettage, papier, pellicule)
├── App.vue                     # en-tête, zone de la vue (avec transition), pied de page
├── router/
│   └── index.js                # 3 routes en mode hash, chargées à la demande
├── stores/
│   └── creatures.js            # useCreatureStore : état, valeurs calculées, actions, persistance
├── views/
│   ├── BestiaireView.vue       # route /         → liste + résumé des favoris
│   ├── InvocationView.vue      # route /invoquer → formulaire
│   └── NotFoundView.vue        # toute autre adresse
└── components/
    ├── AppHeader.vue           # navigation + nombre de favoris
    ├── CreaturesList.vue       # parcourt les créatures visibles et les confie aux cartes
    ├── CreaturesToolbar.vue    # choix du filtre et du tri
    ├── CreatureCard.vue        # une créature : favori, bannir
    ├── FavoritesAside.vue      # liste des favoris, totaux, moyenne
    └── InvocationForm.vue      # saisie, validation, erreurs, ajout
```

Règles suivies entre les composants :

- **Une seule prop** dans toute l'application : `creature`, de `CreaturesList` vers `CreatureCard`.
- **Aucun `emit`** : chaque composant lit le store ou appelle ses actions directement.
- Les deux écrans ne se transmettent rien : ils partagent le même store.
- Le state et les getters sont récupérés avec `storeToRefs()` pour rester réactifs ; les actions sont déstructurées directement depuis le store.

## Le store `creatures`

| | |
|---|---|
| **State** | `creatures`, `nextId`, `typeFilter`, `sortOrder` |
| **Getters** | `visibleCreatures`, `favorites`, `favoritesCount`, `totalHp`, `totalAttack`, `averageAttack` |
| **Actions** | `toggleFavorite(id)`, `banishCreature(id)`, `addCreature(data)`, `setTypeFilter(type)`, `setSortOrder(order)` |
| **Persistance** | `localStorage["bestiaire-v1"]`, uniquement `creatures` et `nextId` |

## Choix techniques

- **« Est favori » vit dans chaque créature** (`isFavorite`). Bannir une créature la retire donc automatiquement des favoris, sans deuxième liste à synchroniser.
- **Les totaux et la moyenne sont calculés** (getters), jamais stockés : ils sont toujours justes. La moyenne vaut `0` quand il n'y a aucun favori, ce qui évite tout `NaN`.
- **Identifiants uniques** : `nextId` est un compteur sauvegardé avec les créatures. Un identifiant n'est jamais réutilisé, même après un bannissement ou un rechargement.
- **Mode hash** (`createWebHashHistory`) : l'adresse contient un `#`, le serveur renvoie toujours `index.html`, donc un rechargement sur `/#/invoquer` fonctionne sur un hébergement statique sans configuration supplémentaire.
- **Vues chargées à la demande** (`() => import(...)`) : chaque vue a son propre fichier après la compilation et n'est téléchargée qu'à la première visite de sa route. Le store, lui, est installé au démarrage dans `main.js`, car il est partagé par tous les écrans.
- **Persistance avec le plugin Pinia** plutôt qu'à la main : moins de code, et seules les données utiles sont sauvegardées (`pick`). Le filtre et le tri ne sont pas sauvegardés : ce sont des préférences d'affichage, pas des données du bestiaire.
- **Données vides ou périmées** : sans sauvegarde, l'application part des six créatures de départ. Si la sauvegarde est illisible, le plugin l'ignore. Si elle ne respecte plus le format attendu (ancienne version, champs manquants, valeurs hors limites), `afterHydrate` la rejette et l'application repart des valeurs de départ.
- **Validation dans le formulaire** : nom de 2 à 30 caractères, type parmi Lac, Marais, Spectre, Bête, Savant, PV de 1 à 200, attaque et défense de 0 à 50, légende facultative de 80 caractères maximum. Les erreurs s'affichent sous chaque champ et rien n'est ajouté tant que le formulaire n'est pas valide.

## Mise en ligne

Le dépôt GitHub est relié à Vercel (préréglage Vite : `npm run build`, dossier `dist`). Chaque envoi sur `main` déclenche une nouvelle compilation et met le site à jour automatiquement.

## Données de départ

| id | Nom | Type | PV | ATK | DEF |
|---|---|---|---|---|---|
| 1 | La Chose des roseaux | Marais | 40 | 12 | 6 |
| 2 | Le Veilleur du phare | Spectre | 55 | 18 | 4 |
| 3 | L'Écailleux du lac noir | Lac | 80 | 25 | 15 |
| 4 | La Momie du grenier | Spectre | 35 | 15 | 20 |
| 5 | Le Loup-garou du brouillard | Bête | 120 | 22 | 18 |
| 6 | Le Savant maudit | Savant | 70 | 30 | 10 |

Vérification : avec les créatures 1 et 2 en favoris, le résumé affiche 2 favoris, 95 PV, 30 d'attaque totale et 15.0 d'attaque moyenne.

## Documentation de référence

- [Vue — List Rendering](https://vuejs.org/guide/essentials/list.html)
- [Vue — Computed Properties](https://vuejs.org/guide/essentials/computed.html)
- [Pinia — Core Concepts](https://pinia.vuejs.org/core-concepts/)
- [Vue Router — Dynamic Matching](https://router.vuejs.org/guide/essentials/dynamic-matching.html)
- [Vue Router — Transitions](https://router.vuejs.org/guide/advanced/transitions.html)
- [MDN — Window.confirm()](https://developer.mozilla.org/fr/docs/Web/API/Window/confirm)

---

Maksym Syniakov — EAFC Charlemagne, 2026


