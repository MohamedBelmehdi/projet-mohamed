// utilisateurs (équipiers)
import bcrypt from 'bcrypt';
import { q } from '../bdd.js';

export async function chercherParLogin(login) {
    const rows = await q('SELECT * FROM utilisateur WHERE login = ? LIMIT 1', [login]);
    return rows[0] || null;
}

export async function verifierMotDePasse(login, motDePasse) {
    const u = await chercherParLogin(login);
    if (!u) return null;
    const ok = await bcrypt.compare(motDePasse, u.mot_de_passe);
    return ok ? u : null;
}

// utilitaire (non utilise pour l'instant, dispo pour ajouter un compte)
export async function hacher(mdp) {
    return bcrypt.hash(mdp, 10);
}
