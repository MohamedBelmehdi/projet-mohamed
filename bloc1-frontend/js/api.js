// petites fonctions pour parler à l'API du back

const BASE = '/api';

export async function chargerCategories() {
    const r = await fetch('data/categories.json');
    return r.json();
}

export async function chargerProduits() {
    const r = await fetch('data/produits.json');
    return r.json();
}

export async function envoyerCommande(payload) {
    const r = await fetch(`${BASE}/commande`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    if (!r.ok) throw new Error('http ' + r.status);
    return r.json();
}
