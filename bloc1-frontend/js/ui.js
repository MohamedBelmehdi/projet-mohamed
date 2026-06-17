// petits helpers d'UI

// utilise toastify (lib externe) pour les notifs d'ajout au panier
export function notifier(msg) {
    if (typeof Toastify === 'undefined') {
        // fallback si toastify n'a pas chargé
        console.log(msg);
        return;
    }
    Toastify({
        text: msg,
        duration: 1600,
        gravity: 'bottom',
        position: 'center',
        style: {
            background: '#c8ff3a',
            color: '#0c0c0c',
            fontWeight: '700',
            borderRadius: '6px',
        },
    }).showToast();
}
