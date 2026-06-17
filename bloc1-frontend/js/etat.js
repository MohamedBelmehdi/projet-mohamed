// etat partagé de la borne
// (j'ai pas pris la peine de faire une classe, c'est juste un objet)

export const etat = {
    cats: [],
    items: {},
    cart: [],
    mode: '',          // 'sur_place' ou 'emporter'
    cur: 'menus',      // categorie active
    menu: null,        // menu en cours de composition
    pick: { accomp: null, boisson: null, sauce: null },
};

// reset complet (utilisé apres avoir confirmé une commande)
export function reset() {
    etat.cart = [];
    etat.mode = '';
    etat.menu = null;
    etat.pick = { accomp: null, boisson: null, sauce: null };
}

// retrouve un produit dans le catalogue
export function chercherProduit(id, cat) {
    const liste = etat.items[cat] || [];
    return liste.find(p => p.id === id) || null;
}
