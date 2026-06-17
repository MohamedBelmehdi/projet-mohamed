# Bloc 5 — Docker + CI

3 conteneurs : `proxy` (nginx), `back` (Node Express), `bdd` (MySQL 8).

## Services

- `proxy` : nginx, sert la borne en statique + reverse proxy vers `back`
- `back` : Express (bloc 2)
- `bdd` : MySQL 8 (volume nommé pour la persistance)

Réseau : `wakdo_net` (interne).

## Sécu

- conteneurs en user non-root quand c'est possible
- secrets dans `.env`, **à ne jamais commit**
- seul le port 80 est exposé

## CI

- `check-back` : `node --check index.js`
- `build-docker` : `docker compose build`
- `deploy` : sur tag `v*` (placeholder SSH pour l'instant)

## Lancer

```bash
cp .env.example .env
docker compose up -d --build
```

- `/` → la borne
- `/login`, `/tableau`, `/cuisine`, `/appel` → back-office

