// point d'entree de la borne - branche les events + boot
import { etat, reset } from './etat.js';
import * as api from './api.js';
import * as panier from './panier.js';
import * as menu from './menu.js';

// === boot ===

document.addEventListener('DOMContentLoaded', async () => {
    try {
        const [cats, items] = await Promise.all([
            api.chargerCategories(),
            api.chargerProduits(),
        ]);
        etat.cats = cats;
        etat.items = items;
        afficherFiltres();
        afficherGrille('menus');
    } catch (err) {
        console.warn('chargement KO', err);
    }

    brancher();
});

function brancher() {
    // splash
    document.querySelectorAll('.wk-splash-btn').forEach(btn => {
        btn.addEventListener('click', () => demarrer(btn.dataset.mode));
    });

    // panier
    document.getElementById('wkOpenCart').addEventListener('click', panier.ouvrir);
    document.getElementById('wkCloseCart').addEventListener('click', panier.fermer);
    document.getElementById('wkProceed').addEventListener('click', allerValidation);

    // composition de menu
    document.getElementById('wkCloseMenu').addEventListener('click', menu.fermer);
    document.getElementById('wkFinishMenu').addEventListener('click', menu.valider);

    // validation
    document.getElementById('wkBackCart').addEventListener('click', retourPanier);
    document.getElementById('wkSend').addEventListener('click', envoyer);

    // ticket final
    document.getElementById('wkRestart').addEventListener('click', repartir);
}

// === rendu : filtres + grille ===

function afficherFiltres() {
    const nav = document.getElementById('wkFilters');
    nav.innerHTML = '';

    etat.cats.forEach(cat => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'wk-pill' + (cat.title === 'menus' ? ' wk-pill-on' : '');
        pill.innerHTML = `
            <img src="data/images${cat.image}" alt="" onerror="this.style.display='none'">
            <span>${cat.title}</span>
        `;
        pill.addEventListener('click', () => changerCategorie(cat.title, pill));
        nav.appendChild(pill);
    });
}

function changerCategorie(name, pill) {
    etat.cur = name;
    document.querySelectorAll('.wk-pill').forEach(p => p.classList.remove('wk-pill-on'));
    pill.classList.add('wk-pill-on');
    afficherGrille(name);
}

function afficherGrille(cat) {
    const grid = document.getElementById('wkGrid');
    const liste = etat.items[cat] || [];

    document.getElementById('wkSectionTitle').textContent = '/' + cat;
    document.getElementById('wkSectionCount').textContent = liste.length + (liste.length > 1 ? ' articles' : ' article');

    grid.innerHTML = '';
    if (liste.length === 0) {
        grid.innerHTML = '<p class="wk-empty">// rien dans cette catégorie</p>';
        return;
    }
    liste.forEach(p => grid.appendChild(fabriquerCarte(p, cat)));
}

function fabriquerCarte(p, cat) {
    const card = document.createElement('article');
    card.className = 'wk-card';
    const estMenu = cat === 'menus';
    const libelle = estMenu ? '+ compose' : '+ ajouter';

    card.innerHTML = `
        <div class="wk-card-img">
            <img src="data/images${p.image}" alt="${p.nom}" onerror="this.src='data/images/placeholder.png'">
        </div>
        <div class="wk-card-body">
            <p class="wk-card-name">${p.nom}</p>
            <p class="wk-card-price">${p.prix.toFixed(2)} €</p>
            <button class="wk-card-btn" type="button" aria-label="${estMenu ? 'Composer le menu' : 'Ajouter au panier'} ${p.nom}">${libelle}</button>
        </div>
    `;

    card.querySelector('button').addEventListener('click', () => {
        if (estMenu) menu.ouvrir(p.id);
        else panier.ajouter(p.id, cat);
    });
    return card;
}

// === flux : depart, validation, envoi, ticket, retour ===

function demarrer(mode) {
    etat.mode = mode;
    document.getElementById('wkSplash').style.display = 'none';
    document.getElementById('wkShell').style.display = 'block';
}

function allerValidation() {
    if (etat.cart.length === 0) return;
    panier.fermer();

    const recap = document.getElementById('wkValidateRecap');
    recap.innerHTML = '';
    let total = 0;
    etat.cart.forEach(l => {
        recap.innerHTML += `<p class="wk-recap-l"><strong>${l.nom}</strong> × ${l.qty} · ${(l.prix * l.qty).toFixed(2)} €</p>`;
        total += l.prix * l.qty;
    });
    recap.innerHTML += `<p class="wk-recap-t">total · ${total.toFixed(2).replace('.', ',')} €</p>`;

    document.getElementById('wkValidate').style.display = 'flex';
}

function retourPanier() {
    document.getElementById('wkValidate').style.display = 'none';
    panier.ouvrir();
}

async function envoyer() {
    const input = document.getElementById('wkInputNum');
    const num = parseInt(input.value, 10);
    if (!num || num < 1 || num > 999) {
        document.getElementById('wkValidateErr').style.display = 'block';
        return;
    }
    document.getElementById('wkValidateErr').style.display = 'none';

    const total = panier.totalGeneral();

    try {
        await api.envoyerCommande({
            numero_client: num,
            type: etat.mode,
            total,
            articles: etat.cart.map(l => ({
                produit_id: l.id, nom: l.nom, quantite: l.qty, prix_unitaire: l.prix,
            })),
        });
    } catch (err) {
        // TODO: si l'API plante on affiche quand meme le ticket - a remplacer en prod
        console.warn('envoi commande KO', err);
    }
    afficherTicket(num, total);
}

function afficherTicket(num, total) {
    document.getElementById('wkValidate').style.display = 'none';
    document.getElementById('wkReceiptNum').textContent = num;
    document.getElementById('wkReceiptMode').textContent = etat.mode === 'sur_place' ? '// sur place' : '// à emporter';

    const ul = document.getElementById('wkReceiptLines');
    ul.innerHTML = '';
    etat.cart.forEach(l => {
        const li = document.createElement('li');
        li.textContent = `${l.nom} × ${l.qty}`;
        ul.appendChild(li);
    });

    document.getElementById('wkReceiptTotal').textContent = 'total · ' + total.toFixed(2).replace('.', ',') + ' €';
    document.getElementById('wkReceiptWait').textContent = String(Math.floor(Math.random() * 14) + 5);
    document.getElementById('wkReceipt').style.display = 'flex';
}

function repartir() {
    reset();
    panier.rafraichir();
    document.getElementById('wkReceipt').style.display = 'none';
    document.getElementById('wkInputNum').value = '';
    document.getElementById('wkSplash').style.display = 'flex';
    document.getElementById('wkShell').style.display = 'none';
}
