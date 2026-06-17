// point d'entree du serveur back
import express from 'express';
import session from 'express-session';

import authRouter from './src/routes/auth.js';
import apiRouter from './src/routes/api.js';
import cuisineRouter from './src/routes/cuisine.js';
import appelRouter from './src/routes/appel.js';
import { authRequis } from './src/middleware.js';
import { page } from './src/vue.js';

const app = express();

// parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// sessions (cookie httpOnly)
app.use(session({
    secret: process.env.SESSION_SECRET || 'wakdo-dev-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax' },
}));

// routes
app.use('/', authRouter);
app.use('/api', apiRouter);
app.use('/cuisine', cuisineRouter);
app.use('/appel', appelRouter);

// tableau de bord
app.get('/tableau', authRequis, (req, res) => {
    // TODO: ajouter un ecran admin pour CRUD le catalogue
    res.send(page('Tableau de bord', `
        <h1>Tableau de bord</h1>
        <p class="profil">Profil : <strong>${req.session.role}</strong></p>
        <ul>
            <li><a href="/cuisine">Écran cuisine</a></li>
            <li><a href="/appel">Écran appel comptoir</a></li>
            <li><a href="/logout">Déconnexion</a></li>
        </ul>
    `));
});

// redirection racine
app.get('/', (req, res) => res.redirect(req.session.uid ? '/tableau' : '/login'));

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`back wakdo en ecoute sur :${PORT}`);
});
