// catalogue produits
import { q } from '../bdd.js';

export function tousActifs() {
    return q(
        `SELECT id, nom, categorie, prix, image
         FROM produit
         WHERE actif = 1
         ORDER BY categorie, nom`
    );
}

export function parCategorie(cat) {
    return q(
        'SELECT * FROM produit WHERE categorie = ? AND actif = 1 ORDER BY nom',
        [cat]
    );
}

export function parId(id) {
    return q('SELECT * FROM produit WHERE id = ?', [id]).then(r => r[0] || null);
}
