// petites helpers HTML pour construire les pages staff
// (pas envie de monter un moteur de template juste pour 4 ecrans)

const baseCSS = `
* { box-sizing:border-box; margin:0; padding:0 }
body { font-family:'Space Grotesk',system-ui,sans-serif; background:#0c0c0c; color:#f5f5f5; padding:32px; min-height:100vh }
h1 { color:#c8ff3a; font-weight:700; margin-bottom:8px; letter-spacing:.5px }
.profil { color:#9a9a9a; margin-bottom:24px; font-size:.9rem }
.profil strong { color:#c8ff3a }
ul { list-style:none; max-width:720px }
li { background:#181818; border-left:3px solid #c8ff3a; padding:14px 18px; margin-bottom:10px; border-radius:4px; display:flex; align-items:center; justify-content:space-between; gap:12px }
a { color:#c8ff3a; text-decoration:none; font-weight:500 }
a:hover { text-decoration:underline }
button { background:#c8ff3a; color:#0c0c0c; border:0; padding:8px 16px; border-radius:4px; cursor:pointer; font-weight:700; font-family:inherit }
button:hover { background:#99cc1f }
.retour { display:inline-block; margin-top:20px; color:#9a9a9a }
.vide { color:#9a9a9a; padding:20px; text-align:center; background:#181818; border-radius:4px }
input { background:#181818; color:#f5f5f5; border:1px solid #c8ff3a; padding:8px 12px; font-family:inherit }
`;

export function page(titre, contenu) {
    return `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>${titre} · Wakdo</title>
    <style>${baseCSS}</style>
</head>
<body>${contenu}</body>
</html>`;
}

export function pageLogin(erreur = null) {
    return page('Connexion', `
        <h1>Wakdo</h1>
        <p class="profil">Espace équipe.</p>
        ${erreur ? `<p style="color:#ff6b6b;margin-bottom:14px">${erreur}</p>` : ''}
        <form method="POST" action="/login" style="max-width:320px">
            <p style="margin-bottom:12px"><label>Identifiant<br><input name="login" required style="width:100%"></label></p>
            <p style="margin-bottom:14px"><label>Mot de passe<br><input type="password" name="motdepasse" required style="width:100%"></label></p>
            <button style="padding:10px 24px">Entrer</button>
        </form>
        <p style="opacity:.6;font-size:.85rem;margin-top:18px">Démo (mdp wakdo123) : admin, cuisine, accueil</p>
    `);
}
