# Meeplog

Carnet de soirées jeux de société : soirées, parties, scores, classements.
Deux packages npm indépendants, chacun avec son `package.json` :

- `/` : front React 19, Vite, Mantine, TanStack Query, React Router
- `/server` : API Express 5, Zod, Prisma, PostgreSQL

## Mode d'apprentissage

Le front est reconstruit de zéro par l'utilisateur, pour comprendre le projet. L'ancienne version est sur la branche `STABLE_v1`, à ne jamais modifier.

- Expliquer, donner des indices et relire, mais n'écrire ou ne modifier du code que si l'utilisateur le demande explicitement.
- Avancer par petites étapes, sans ajouter de fonctionnalité ni d'abstraction non demandée.
- Ne pas recopier le code de `STABLE_v1` sans demande explicite.

## Commandes

Node : version du `.nvmrc`. Base de données : `docker compose up -d`.

| Où | Commande | Rôle |
| --- | --- | --- |
| `/` | `npm run lint` | Oxlint, front et serveur |
| `/` | `npm run format` | Formatage Oxfmt, front et serveur |
| `/` | `npm test` | Tests du front uniquement |
| `/` | `npm run build` | Types + build du front |
| `/` | `npx knip` | Code et dépendances inutilisés |
| `/server` | `npm run typecheck` | Types du serveur |
| `/server` | `npm test` | Tests du serveur |

Avant de terminer une tâche, lancer celles qui concernent les fichiers modifiés.
Le pre-commit lance le lint, la vérification du formatage, les tests du front et Knip, mais ni les types, ni les tests du serveur.

## Base de données

- Toute modification de `server/prisma/schema.prisma` doit être accompagnée d'une migration, dans le même commit.
- Ne lancer aucune commande qui modifie la base (`db:migrate`, `db:deploy`, `db:seed`, `db:reset`, SQL) sans l'accord de l'utilisateur. `npm run db:generate` met à jour les types sans toucher à la base.
- Créer une migration depuis `/server` avec `npm run db:migrate -- --name <nom>`. La commande est interactive : si elle refuse de se lancer, demander à l'utilisateur de l'exécuter.
- Si elle propose de réinitialiser la base, refuser et prévenir l'utilisateur.
- Ne pas utiliser `prisma db push`, qui modifie la base sans créer de migration.
- Ne jamais modifier ni supprimer une migration déjà committée, en créer une nouvelle.

## Serveur

- Un dossier par ressource : `routes` (validation) → `controller` (HTTP) → `service` (Prisma, métier).
- Valider les entrées dans les routes avec `validateParams` / `validateBody` et un schéma Zod.
- Les types viennent des schémas via `z.infer`.
- Pour une erreur métier, lancer `HttpError` : `errorHandler` gère la réponse.
- Déclarer les routes fixes (`/leaderboard`) avant `/:id`.
- Quand une route est ajoutée, modifiée ou supprimée, mettre à jour `server/openapi.yaml`, qui décrit l'API, et la collection Bruno dans `server/bruno`. Les requêtes Bruno n'utilisent que des données créées par la collection (`setup`), jamais d'ids existants.
- Les règles de victoire sont dans `server/src/common/scoring.ts`, sans miroir côté front pour l'instant. Si le front en recrée un, modifier les deux ensemble.

## Front

- Appels API dans `src/api`, un fichier par ressource, jamais de `fetch` dans un composant.
- Après une mutation, invalider les query keys de la ressource.
- Les types de l'API sont écrits à la main côté front : les mettre à jour quand l'API change.
- HTML et CSS pour la structure, Mantine pour les composants pénibles à refaire.
- Un fichier `.css` à côté de chaque composant ou page, importé par lui. Une classe racine unique, au nom du composant (`header`, `board-game-row`), et les autres classes imbriquées dedans.
- Logique pure dans `*.logic.ts`, testée dans `tests/`.
- Un même formulaire sert à créer et à modifier.

## Règles

- Commentaires du code et messages d'erreur de l'API en anglais.
- Ne jamais committer `.env` ni exposer `BGG_API_TOKEN` côté front.
- La synchro BGG va de BGG vers la base et ne supprime jamais de jeu.
- Pas de nouvelle dépendance sans demander.
- Les conventions de ce fichier priment sur le plugin ponytail : simplifier le code, mais garder le découpage, la validation et les tests.
