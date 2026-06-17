// composition d'un menu (burger + accomp + boisson + sauce)
import { etat, chercherProduit } from './etat.js';
import * as panier from './panier.js';

export function ouvrir(id) {
    const m = chercherProduit(id, 'menus');
    if (!m) return;

    etat.menu = m;
    etat.pick = { accomp: null, boisson: null, sauce: null };

    document.getElementById('wkMenuTitle').textContent = m.nom;

    peindre('wkChipsAccomp', [...(etat.items.frites || []), ...(etat.items.salades || [])], 'accomp', true);
    peindre('wkChipsBoisson', etat.items.boissons || [], 'boisson', true);
    peindre('wkChipsSauce',   etat.items.sauces   || [], 'sauce',   false);

    document.getElementById('wkMenuModal').setAttribute('open', 'open');
}

export function fermer() {
    document.getElementById('wkMenuModal').removeAttribute('open');
    etat.menu = null;
}

function peindre(targetId, liste, type, avecTailles) {
    const zone = document.getElementById(targetId);
    zone.innerHTML = '';
    liste.forEach(p => {
        if (avecTailles) {
            zone.appendChild(boutonOption(p, type, 'petite', 0));
            zone.appendChild(boutonOption(p, type, 'grande', 0.5));
        } else {
            zone.appendChild(boutonOption(p, type, '', 0));
        }
    });
}

function boutonOption(p, type, taille, supp) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'wk-chip';
    chip.dataset.type = type;
    const lib = taille === 'grande' ? `Grande ${p.nom}` : p.nom;
    const prix = (p.prix + supp).toFixed(2);
    chip.innerHTML = `<span>${lib}</span><strong>${prix}€</strong>`;
    chip.addEventListener('click', () => {
        document.querySelectorAll(`.wk-chip[data-type="${type}"]`).forEach(c => c.classList.remove('wk-chip-on'));
        chip.classList.add('wk-chip-on');
        if (type === 'accomp')  etat.pick.accomp  = { produit: p, taille, supp };
        if (type === 'boisson') etat.pick.boisson = { produit: p, taille, supp };
        if (type === 'sauce')   etat.pick.sauce   = { produit: p };
    });
    return chip;
}

export function valider() {
    if (!etat.pick.accomp || !etat.pick.boisson || !etat.pick.sauce) {
        alert('il manque un choix (accompagnement, boisson ou sauce)');
        return;
    }
    const m = etat.menu;
    const a = etat.pick.accomp, b = etat.pick.boisson, s = etat.pick.sauce;
    // prix = menu + chaque composant + majo grande taille
    const total = m.prix + a.produit.prix + a.supp + b.produit.prix + b.supp + s.produit.prix;
    const nomA = a.taille === 'grande' ? 'Grande ' + a.produit.nom : a.produit.nom;
    const nomB = b.taille === 'grande' ? 'Grande ' + b.produit.nom : b.produit.nom;

    etat.cart.push({
        id: m.id,
        nom: m.nom,
        prix: total,
        cat: 'menus',
        qty: 1,
        detail: `${nomA} · ${nomB} · ${s.produit.nom}`,
    });

    fermer();
    panier.rafraichir();
    panier.ouvrir();
}
