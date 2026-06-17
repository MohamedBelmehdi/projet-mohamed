// middlewares pour proteger les routes

// l'utilisateur doit etre connecte
export function authRequis(req, res, next) {
    if (!req.session.uid) return res.redirect('/login');
    next();
}

// l'utilisateur doit avoir au moins un des roles donnes
export function roleRequis(...rolesOk) {
    return (req, res, next) => {
        if (!req.session.uid) return res.redirect('/login');
        if (!rolesOk.includes(req.session.role)) {
            return res.status(403).send('Acces refuse');
        }
        next();
    };
}
