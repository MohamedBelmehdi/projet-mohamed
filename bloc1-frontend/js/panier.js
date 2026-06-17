// gestion du panier (ajout, suppression, affichage)
import { etat, chercherProduit } from './etat.js';
import { notifier } from './ui.js';

export function ajouter(id, cat) {
    const p = chercherProduit(id, cat);
    if (!p) return;

    // si c'est le meme produit sans detail (donc pas un menu compose), on incremente
    const deja = etat.cart.find(l => l.id === id && l.cat === cat && !l.detail);
    if (deja) {
        deja.qty += 1;
    } else {
        etat.cart.push({ id, nom: p.nom, prix: p.prix, cat, qty: 1, detail: '' });
    }

    rafraichir();
    notifier(`+ ${p.nom}`);
}

export function retirer(index) {
    etat.cart.splice(index, 1);
    rafraichir();
}

export function rafraichir() {
    let n = 0;
    let total = 0;
    etat.cart.forEach(l => { n += l.qty; total += l.prix * l.qty; });
    document.getElementById('wkCartCount').textContent = n;

    const body = document.getElementById('wkCartBody');
    const foot = document.getElementById('wkCartFoot');

    if (etat.cart.length === 0) {
        body.innerHTML = '<p class="wk-cart-empty">Panier vide.</p>';
        foot.style.display = 'none';
        return;
    }

    body.innerHTML = '';
    etat.cart.forEach((l, i) => {
        const row = document.createElement('div');
        row.className = 'wk-cart-row';
        const qtyTxt = l.qty > 1 ? ` × ${l.qty}` : '';
        const det = l.detail ? `<small>${l.detail}</small>` : '';
        row.innerHTML = `
            <div class="wk-cart-row-info">
                <p>${l.nom}${qtyTxt}</p>
                ${det}
            </div>
            <p class="wk-cart-row-price">${(l.prix * l.qty).toFixed(2)} €</p>
            <button class="wk-cart-row-x" type="button" aria-label="Retirer">×</button>
        `;
        row.querySelector('.wk-cart-row-x').addEventListener('click', () => retirer(i));
        body.appendChild(row);
    });

    document.getElementById('wkCartTotal').textContent = total.toFixed(2).replace('.', ',') + ' €';
    foot.style.display = 'block';
}

export function ouvrir() {
    document.getElementById('wkCartPanel').classList.add('wk-cart-open');
}

export function fermer() {
    document.getElementById('wkCartPanel').classList.remove('wk-cart-open');
}

export function totalGeneral() {
    return etat.cart.reduce((acc, l) => acc + l.prix * l.qty, 0);
}
