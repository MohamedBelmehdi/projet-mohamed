// API publique pour la borne client
import { Router } from 'express';
import * as produits from '../repository/produits.js';
import * as commandes from '../repository/commandes.js';

const router = Router();

router.get('/produits', async (req, res) => {
    const cat = req.query.categorie;
    const liste = cat ? await produits.parCategorie(cat) : await produits.tousActifs();
    res.json(liste);
});

router.post('/commande', async (req, res) => {
    const { numero_client, type, total, articles } = req.body || {};

    // validation rapide (numero entre 1 et 999, au moins un article)
    if (!numero_client || !Array.isArray(articles) || articles.length === 0) {
        return res.status(400).json({ erreur: 'donnees invalides' });
    }

    try {
        const id = await commandes.enregistrer({
            numero_client: Number(numero_client),
            mode: type === 'emporter' ? 'emporter' : 'sur_place',
            total: Number(total) || 0,
            articles,
        });
        res.status(201).json({ ok: true, commande: id });
    } catch (e) {
        console.error('erreur enregistrement commande', e);
        res.status(500).json({ erreur: 'erreur serveur' });
    }
});

export default router;
