# Wakdo (Mohamed)

Projet RNCP 37805. Borne de commande Wakdo + back-office.

## Les blocs

- `bloc1-frontend/` : la borne (HTML / CSS / JS en modules)
- `bloc2-backend/` : back-office Node.js (Express + MySQL)
- `bloc5-devops/` : conteneurs Docker + CI

## Pour lancer en local (sans Docker)

1. importer `bloc2-backend/schema.sql` dans MySQL
2. `cp bloc2-backend/.env.example bloc2-backend/.env` puis remplir
3. `cd bloc2-backend && npm install && npm run dev`
4. ouvrir `bloc1-frontend/index.html` (via un mini serveur pour que les modules JS marchent, ex : `npx serve bloc1-frontend`)

Avec Docker : voir `bloc5-devops/README.md`.

## Comptes de démo (mdp `wakdo123`)

- admin
- cuisine
- accueil

## A faire / à finir

- pas encore d'écran admin pour gérer le catalogue (catalogue géré direct en base pour l'instant)
- vrai déploiement SSH en CI (juste un placeholder pour l'instant)
- HTTPS sur le proxy
