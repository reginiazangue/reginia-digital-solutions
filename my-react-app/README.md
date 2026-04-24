markdown# Reginia Digital Solutions — Plateforme de Gestion de Projets

## Présentation

Reginia Digital Solutions est une plateforme web de gestion de projets collaboratifs développée pour l'entreprise Digital Solutions basée à Douala, Cameroun. Elle permet de gérer les projets, les tâches et les membres de l'équipe avec un système de rôles (Administrateur / Membre).

---

## Technologies utilisées

### Frontend

- React 18 (Vite)
- React Router DOM — navigation client-side
- Tailwind CSS — design responsive
- LocalStorage — stockage session utilisateur

### Backend

- Node.js + Express — API RESTful
- JSON (fichiers dans backend/data/) — base de données fichier
- JWT — authentification par token
- bcryptjs — hashage des mots de passe
- CORS — sécurité cross-origin

---

## Structure du projet

DEV WEB DYNAMIQUE/
│
├── backend/ # Serveur Node/Express
│ ├── controllers/ # Logique métier
│ ├── data/ # Base de données JSON
│ │ └── Users.json # Données utilisateurs
│ ├── routes/ # Endpoints API
│ │ └── authRoutes.js # Routes authentification
│ ├── .env # Variables d'environnement
│ ├── server.js # Point d'entrée serveur
│ └── package.json
│
└── my-react-app/ # Application Frontend
├── src/
│ ├── components/
│ │ └── Layout.jsx # Sidebar + navigation commune
│ ├── pages/
│ │ ├── Login.jsx # Page de connexion
│ │ ├── Register.jsx # Page d'inscription
│ │ ├── Dashboard.jsx # Vue d'ensemble
│ │ ├── Projets.jsx # Gestion des projets
│ │ ├── Taches.jsx # Gestion des tâches
│ │ ├── Equipe.jsx # Gestion des membres
│ │ └── Profil.jsx # Profil utilisateur
│ ├── App.jsx # Routing principal
│ └── main.jsx # Point d'entrée React
└── package.json

---

## Installation et lancement

### Prérequis

- Node.js v18+
- npm

### 1. Lancer le Backend

```bash
# Aller dans le dossier backend
cd backend

# Installer les dépendances
npm install

# Lancer le serveur
node server.js
```

Le serveur sera accessible sur **http://localhost:5000**

### 2. Lancer le Frontend

```bash
# Aller dans le dossier frontend
cd my-react-app

# Installer les dépendances
npm install

# Lancer l'application
npm run dev
```

L'application sera accessible sur **http://localhost:5173**

---

## Variables d'environnement

Créer un fichier `.env` dans le dossier `backend/` :

```env
PORT=5000
JWT_SECRET=monsecretjwt2026
JWT_EXPIRES_IN=24h
```

---

## Comptes de test

| Rôle           | Email                       | Mot de passe |
| -------------- | --------------------------- | ------------ |
| Administrateur | reginia@digitalsolutions.cm | admin123     |
| Membre         | membre@test.com             | 123456       |

---

## Base de données (JSON)

Les données sont stockées dans des fichiers JSON dans le dossier `backend/data/`.

### Structure Users.json

```json
[
  {
    "id": 1,
    "nom": "Reginia Zangue",
    "email": "reginia@digitalsolutions.cm",
    "password": "hashedPassword",
    "role": "Administrateur",
    "poste": "Chef de projet",
    "telephone": "+237 651 689 445"
  }
]
```

### Projets (données frontend)

```json
{
  "id": 1,
  "titre": "Refonte Site Web",
  "description": "Redesign complet du portail client",
  "statut": "En cours",
  "membres": 5,
  "progress": 68,
  "date": "2026-03-15"
}
```

### Tâches (données frontend)

```json
{
  "id": 1,
  "titre": "Créer la maquette UI",
  "description": "Design des écrans principaux",
  "projet": "Refonte Site Web",
  "assignee": "Reginia Zangue",
  "statut": "Terminé",
  "echeance": "2026-04-10"
}
```

---

## API Endpoints

### Authentification

| Méthode | Endpoint           | Description |
| ------- | ------------------ | ----------- |
| POST    | /api/auth/register | Inscription |
| POST    | /api/auth/login    | Connexion   |

---

## Fonctionnalités

### Niveau 1 — Fonctionnalités de base ✅

#### Authentification

- Connexion avec email et mot de passe
- Inscription avec validation
- Système de rôles : Administrateur / Membre
- Déconnexion
- JWT token

#### Gestion des Projets

- Lister tous les projets
- Créer un projet (Admin uniquement)
- Modifier un projet (Admin uniquement)
- Supprimer un projet (Admin uniquement)
- Recherche et filtrage par statut

#### Gestion des Tâches

- Lister toutes les tâches
- Créer une tâche (Admin uniquement)
- Modifier une tâche (Admin uniquement)
- Supprimer une tâche (Admin uniquement)
- Changer le statut (À faire / En cours / Terminé)

#### Gestion de l'Équipe

- Lister les membres
- Ajouter un membre (Admin uniquement)
- Modifier un membre (Admin uniquement)
- Supprimer un membre (Admin uniquement)

#### Profil

- Voir et modifier ses informations

### Niveau 2 — Fonctionnalités avancées ✅

- Interface responsive (mobile, tablette, desktop)
- Recherche instantanée
- Filtrage par statut
- Barre de progression des projets
- Sidebar avec menu hamburger sur mobile

---

## Pages de l'application

| Page      | URL        | Accès  |
| --------- | ---------- | ------ |
| Login     | /login     | Public |
| Register  | /register  | Public |
| Dashboard | /dashboard | Tous   |
| Projets   | /projets   | Tous   |
| Tâches    | /taches    | Tous   |
| Équipe    | /equipe    | Tous   |
| Profil    | /profil    | Tous   |

---

## Sécurité

- Mots de passe hashés avec bcryptjs
- Authentification JWT avec expiration
- Système de rôles (Admin/Membre)
- Validation des formulaires côté client
- CORS configuré

---

## Responsive Design

| Écran    | Breakpoint     |
| -------- | -------------- |
| Mobile   | < 768px        |
| Tablette | 768px — 1024px |
| Desktop  | > 1024px       |

---

## Contact

- **Entreprise** : Digital Solutions
- **Localisation** : Douala, Cameroun
- **Email** : reginia@digitalsolutions.cm
- **Téléphone** : +237 651 689 445

---

## Auteur

**Reginia Zangue**  
Chef de projet — Digital Solutions  
Douala, Cameroun — 2026
