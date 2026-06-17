// ecran appel comptoir (admin + accueil)
import { Router } from 'express';
import { roleRequis } from '../middleware.js';
import * as commandes from '../repository/commandes.js';
import { page } from '../vue.js';

const router = Router();

router.get('/', roleRequis('admin', 'accueil'), async (req, res) => {
    const liste = await commandes.pretesARemettre();
    const items = liste.map(c => `
        <li>
            <span>N° ${c.numero_client} — ${Number(c.total).toFixed(2)} €</span>
            <form method="POST" action="/appel/remettre">
                <input type="hidden" name="id" value="${c.id}">
                <button>Remettre</button>
            </form>
        </li>
    `).join('');

    res.send(page('Appel comptoir', `
        <h1>Appel comptoir</h1>
        <p class="profil">${liste.length} commande${liste.length > 1 ? 's' : ''} à remettre</p>
        ${liste.length ? `<ul>${items}</ul>` : '<div class="vide">Aucune commande prête</div>'}
        <a class="retour" href="/tableau">← retour</a>
    `));
});

router.post('/remettre', roleRequis('admin', 'accueil'), async (req, res) => {
    const id = Number(req.body.id);
    const cmd = await commandes.parId(id);
    if (cmd && cmd.etat === 'prete') {
        await commandes.changerEtat(id, 'remise');
    }
    res.redirect('/appel');
});

export default router;
