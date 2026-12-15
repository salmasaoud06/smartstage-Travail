# SmartStage
TP intégrateur M117 - Architecture Web pour IA - EST Béni Mellal - Bachelor 2IADS.

**Étudiant : SAOUD SALMA**

## Fonctionnalités

- Consultation des offres de stage, détails d'une offre
- Recherche par titre, filtre par ville, réinitialisation, nombre de résultats
- Ajout, modification et suppression (avec confirmation) d'une offre
- Interface responsive (Tailwind CSS v4)
- API REST NestJS connectée à MySQL via Prisma

## Architecture

React (Vite, Tailwind v4) -> Controller NestJS -> Service NestJS -> Prisma 6 -> MySQL.
Les données reviennent vers React sous forme de réponse JSON.

![Architecture](docs/architecture.png)

## Technologies

React + Vite, Tailwind CSS v4, NestJS 11, pnpm 10, Node.js 22 LTS, Prisma 6, MySQL (XAMPP), Postman.

## Prérequis

- Node.js 22 LTS
- pnpm 10 (`npm install -g pnpm@10`)
- XAMPP (Apache + MySQL) et phpMyAdmin
- Git

## Installation et lancement

### 1. Base de données (base vide)

1. Démarrer **Apache** et **MySQL** dans XAMPP.
2. Ouvrir <http://localhost/phpmyadmin> et créer une base **vide** nommée `smartstage`.
   Aucune table n'est créée à la main : la structure est définie par Prisma.

### 2. Backend (<http://localhost:3000>)

```powershell
cd backend
pnpm install
copy .env.example .env
```

Adapter `DATABASE_URL` dans `.env` (avec XAMPP : `mysql://root:@localhost:3306/smartstage`). Puis :

```powershell
pnpm exec prisma migrate deploy
pnpm exec prisma generate
pnpm start:dev
```

`migrate deploy` applique la migration initiale (dossier `backend/prisma/migrations`) et crée la table `stages`.

### 3. Données initiales

Dans phpMyAdmin > base `smartstage` > onglet **SQL**, exécuter le contenu de
[`docs/donnees-initiales.sql`](docs/donnees-initiales.sql) (5 offres).

### 4. Frontend (<http://localhost:5173>)

```powershell
cd frontend
npm install
copy .env.example .env
npm run dev
```

Lancer le backend et le frontend dans deux terminaux séparés.

## API REST

| Méthode | Route | Fonctionnalité |
| --- | --- | --- |
| GET | `/stages` | Liste des offres |
| GET | `/stages/:id` | Détails d'une offre (404 si inexistante) |
| GET | `/stages/ville/:ville` | Filtrage par ville |
| POST | `/stages` | Ajout (400 si données invalides) |
| PATCH | `/stages/:id` | Modification |
| DELETE | `/stages/:id` | Suppression |

## Modèle de données (Prisma)

Table `stages` : `id` (auto-incrément), `titre` (150), `entreprise` (100), `ville` (100),
`domaine` (100), `duree` (50), `description` (texte). Tous les champs sont obligatoires.

## Captures d'écran

### Base de données (phpMyAdmin)

![Table stages](docs/phpmyadmin-table-stages.png)

### Tests de l'API (Postman)

| Test | Capture |
| --- | --- |
| GET /stages | ![GET stages](docs/postman-get-stages.png) |
| GET /stages/1 | ![GET stage](docs/postman-get-stage-id.png) |
| GET /stages/999 (404) | ![404](docs/postman-404-introuvable.png) |
| GET /stages/abc (400) | ![400](docs/postman-400-id-invalide.png) |
| GET /stages/ville/Rabat | ![Ville](docs/postman-get-ville-rabat.png) |
| POST /stages (201) | ![POST](docs/postman-post-201.png) |
| POST invalide (400) | ![POST 400](docs/postman-post-400-validation.png) |
| Vérification dans phpMyAdmin après ajout | ![phpMyAdmin](docs/phpmyadmin-apres-ajout.png) |
| PATCH /stages/6 (200) | ![PATCH](docs/postman-patch-200.png) |
| PATCH /stages/999 (404) | ![PATCH 404](docs/postman-patch-404.png) |
| DELETE /stages/6 déjà supprimée (404) | ![DELETE 404](docs/postman-delete-404.png) |


### Application

| Liste et recherche | Filtre par ville |
|---|---|
| ![Liste](docs/app-liste.png) | ![Filtre](docs/app-filtre-ville.png) |

| Recherche par titre | Détails d'une offre |
|---|---|
| ![Recherche](docs/app-recherche.png) | ![Détails](docs/app-details.png) |

| Ajout | Modification |
|---|---|
| ![Ajout](docs/app-ajouter.png) | ![Modification](docs/app-modifier.png) |

Suppression avec confirmation :

![Suppression](docs/app-supprimer-confirmation.png)

Version mobile (responsive, une seule colonne) :

![Version mobile](docs/app-mobile.png)