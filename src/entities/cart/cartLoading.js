const KEY = "cart";

export function loadCartFromStorage() {
    try {
        const raw = localStorage.getItem(KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

export function saveCartToStorage(cartItems) {
    localStorage.setItem(KEY, JSON.stringify(cartItems));
}