// ecran cuisine (admin + cuisine)
import { Router } from 'express';
import { roleRequis } from '../middleware.js';
import * as commandes from '../repository/commandes.js';
import { page } from '../vue.js';

const router = Router();

router.get('/', roleRequis('admin', 'cuisine'), async (req, res) => {
    const liste = await commandes.pourCuisine();
    const items = liste.map(c => `
        <li>
            <span>N° ${c.numero_client} — ${c.etat}</span>
            <form method="POST" action="/cuisine/avancer">
                <input type="hidden" name="id" value="${c.id}">
                ${c.etat === 'nouvelle'
                    ? '<button name="vers" value="en_cours">Commencer</button>'
                    : '<button name="vers" value="prete">Marquer prête</button>'}
            </form>
        </li>
    `).join('');

    res.send(page('Cuisine', `
        <h1>Cuisine</h1>
        <p class="profil">${liste.length} commande${liste.length > 1 ? 's' : ''} à préparer</p>
        ${liste.length ? `<ul>${items}</ul>` : '<div class="vide">Aucune commande en attente</div>'}
        <a class="retour" href="/tableau">← retour</a>
    `));
});

router.post('/avancer', roleRequis('admin', 'cuisine'), async (req, res) => {
    const id = Number(req.body.id);
    const vers = req.body.vers;
    if (id && (vers === 'en_cours' || vers === 'prete')) {
        await commandes.changerEtat(id, vers);
    }
    res.redirect('/cuisine');
});

export default router;
