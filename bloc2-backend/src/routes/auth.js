// routes auth : /login, /logout
import { Router } from 'express';
import * as utilisateurs from '../repository/utilisateurs.js';
import { pageLogin } from '../vue.js';

const router = Router();

router.get('/login', (req, res) => {
    res.send(pageLogin());
});

router.post('/login', async (req, res) => {
    const { login, motdepasse } = req.body || {};
    const u = await utilisateurs.verifierMotDePasse(login || '', motdepasse || '');

    if (!u) {
        return res.status(401).send(pageLogin('Identifiants invalides'));
    }
    req.session.uid = u.id;
    req.session.role = u.role;
    res.redirect('/tableau');
});

router.get('/logout', (req, res) => {
    req.session.destroy(() => res.redirect('/login'));
});

export default router;
