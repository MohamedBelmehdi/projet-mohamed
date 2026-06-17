# Bloc 2 — Back-office

Back en Node.js + Express + MySQL. Architecture en repository (pas d'ORM).

## Stack

- Node 20+
- Express (router)
- mysql2/promise (prepared statements)
- bcrypt
- sessions Express

## Structure

```
bloc2-backend/
├── index.js               point d'entree (config Express)
├── schema.sql             schema BDD
├── src/
│   ├── bdd.js             pool MySQL + helper q()
│   ├── middleware.js      authRequis, roleRequis
│   ├── vue.js             helpers HTML pour les ecrans staff
│   ├── repository/
│   │   ├── utilisateurs.js
│   │   ├── produits.js
│   │   └── commandes.js
│   └── routes/
│       ├── auth.js        /login /logout
│       ├── api.js         /api/produits /api/commande
│       ├── cuisine.js     /cuisine + /cuisine/avancer
│       └── appel.js       /appel + /appel/remettre
```

J'ai préféré un pattern repository (fonctions plain qui parlent à la BDD) plutôt qu'une hiérarchie de classes. Ça reste lisible et chaque entité a son propre fichier.

## Schema BDD

- `utilisateur` : login, mot_de_passe (bcrypt), role (admin/cuisine/accueil)
- `produit` : nom, categorie, prix, image, actif
- `commande` : numero_client, mode (sur_place/emporter), total, etat (nouvelle → en_cours → prete → remise)
- `commande_ligne` : article, prix, quantite (FK vers commande)

## Routes

- `GET /api/produits` (`?categorie=burger` optionnel)
- `POST /api/commande` : reçoit une commande depuis la borne
- `GET/POST /login`, `GET /logout`
- `GET /tableau` (auth)
- `GET /cuisine`, `POST /cuisine/avancer` (admin + cuisine)
- `GET /appel`, `POST /appel/remettre` (admin + accueil)

## Lancer

```bash
mysql -u root -p < schema.sql
cp .env.example .env
npm install
npm start
# ou npm run dev en mode --watch
```

Comptes (mdp `wakdo123`) : admin, cuisine, accueil.
