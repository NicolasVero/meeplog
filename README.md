# Meeplog

Carnet de soirées jeux de société : on enregistre les soirées, les jeux joués, les scores de chaque joueur, et l'app calcule les classements.

## Stack

| Partie | Technos |
| --- | --- |
| Front (`/`) | React 19, Vite, TypeScript, Mantine 9 (core, form, dates, modals, notifications), TanStack Query, React Router |
| API (`/server`) | Express 5, Zod, Prisma, PostgreSQL |

## Démarrer

Prérequis : Node, dans la version du `.nvmrc` (`nvm install` l'installe), et Docker pour PostgreSQL.

```bash
# Base de données (à la racine)
docker compose up -d

# API
cd server
npm install
cp .env.example .env   # puis renseigner BGG_USERNAME et BGG_API_TOKEN (optionnel)
npm run db:deploy  # crée les tables (applique les migrations)
npm run db:seed    # données de démo (optionnel)
npm run dev        # http://localhost:4000

# Front (autre terminal, à la racine)
npm install
npm run dev        # http://localhost:5173
```

### BoardGameGeek

L'intégration BGG (recherche, pré-remplissage, synchro de collection) passe par le serveur, qui garde le token secret :

- `BGG_API_TOKEN` : token d'application obtenu sur boardgamegeek.com/applications ;
- `BGG_USERNAME` : pseudo dont la collection est synchronisée.

La synchro va de BGG vers la base uniquement (l'API BGG est en lecture seule) et ne supprime jamais de jeu.

En dev, Vite redirige `/api/*` vers `http://localhost:4000` (voir `vite.config.ts`). En production, définir `VITE_API_URL`.

## Scripts

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de dev Vite |
| `npm run build` | Vérification TypeScript + build de production |
| `npm run lint` | Oxlint, front et serveur |
| `npm run format` | Formate le code avec Oxfmt, front et serveur (`npm run format:check` pour vérifier sans modifier) |
| `npm test` | Tests unitaires Vitest (aussi dans `server/`) ; `npm run test:watch` pour les relancer à chaque modification |
| `server: npm run db:migrate` | Crée et applique une migration après une modification de `schema.prisma` |
| `server: npm run db:deploy` | Applique les migrations existantes (premier lancement, ou après un `git pull`) |
| `server: npm run db:reset` | Efface la base, rejoue les migrations et relance le seed (demande confirmation) |

Le dossier `server/bruno` contient une collection [Bruno](https://www.usebruno.com) pour tester l'API à la main : l'ouvrir avec « Open Collection » et choisir l'environnement `local`.
Lancer d'abord le dossier `setup`, qui crée les données utilisées par les autres requêtes, et terminer par `cleanup`, qui les supprime.
Pour tout exécuter en ligne de commande, depuis `server/bruno` : `npx @usebruno/cli run -r --env local`.

## Organisation du front

```
src/
  api/          client fetch, types, query options et mutations par ressource
  components/   formulaires (GameNightFields, PlayForm, PlayerForm, BoardGameForm) et composants d'affichage
  pages/        une page par route
  utils/        dates, statistiques (victoires, classements), notifications et confirmations
```

Conventions :

- Les formulaires utilisent `@mantine/form`, avec des fonctions pures `validate`, `toInput` et `toFormValues` définies hors du composant.
- Un même formulaire sert à la création et à la modification : il reçoit l'entité en prop optionnelle.
- Les pages de détail chargent la donnée, puis montent le formulaire une fois qu'elle est disponible, ce qui évite un `useEffect` pour initialiser les valeurs.
- Après une mutation, on invalide les query keys de la ressource concernée.

## Licence

MIT, voir [LICENSE](LICENSE).
