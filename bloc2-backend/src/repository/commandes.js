// commandes (anciennement tickets dans le sujet)
// les etats : nouvelle -> en_cours -> prete -> remise
import { q, getPool } from '../bdd.js';

const ETATS = ['nouvelle', 'en_cours', 'prete', 'remise'];

// les commandes que la cuisine doit preparer (nouvelle + en_cours)
export function pourCuisine() {
    return q(
        `SELECT * FROM commande
         WHERE etat IN ('nouvelle','en_cours')
         ORDER BY created_at ASC`
    );
}

// les commandes pretes a etre remises au comptoir
export function pretesARemettre() {
    return q(
        `SELECT * FROM commande WHERE etat = 'prete' ORDER BY created_at ASC`
    );
}

export function parId(id) {
    return q('SELECT * FROM commande WHERE id = ?', [id]).then(r => r[0] || null);
}

// passe une commande à un nouvel etat
// on stamp finished_at uniquement quand on remet la commande
export async function changerEtat(id, vers) {
    if (!ETATS.includes(vers)) return false;
    if (vers === 'remise') {
        await q('UPDATE commande SET etat = ?, finished_at = NOW() WHERE id = ?', [vers, id]);
    } else {
        await q('UPDATE commande SET etat = ? WHERE id = ?', [vers, id]);
    }
    return true;
}

// creation d'une commande depuis la borne (avec ses lignes, dans une transaction)
export async function enregistrer(payload) {
    const conn = await getPool().getConnection();
    try {
        await conn.beginTransaction();

        const [r] = await conn.execute(
            `INSERT INTO commande (numero_client, mode, total, etat)
             VALUES (?, ?, ?, 'nouvelle')`,
            [payload.numero_client, payload.mode, payload.total]
        );
        const id = r.insertId;

        for (const a of payload.articles) {
            await conn.execute(
                `INSERT INTO commande_ligne (commande_id, article, prix, quantite)
                 VALUES (?, ?, ?, ?)`,
                [id, a.nom, a.prix_unitaire, a.quantite]
            );
        }

        await conn.commit();
        return id;
    } catch (e) {
        await conn.rollback();
        throw e;
    } finally {
        conn.release();
    }
}
