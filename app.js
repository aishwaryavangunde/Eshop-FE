const API_BASE = "http://localhost:8080/api/products";

// --- API calls ---
async function getProducts() {
    const res = await fetch(API_BASE);
    return res.json();
}
async function getProduct(id) {
    const res = await fetch(`${API_BASE}/${id}`);
    return res.json();
}

// --- Cart handling (localStorage) ---
function getCart() {
    return JSON.parse(localStorage.getItem("cart") || "[]");
}
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}
function addToCart(product, qty = 1) {
    let cart = getCart();
    const existing = cart.find(p => p.id === product.id);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ ...product, qty });
    }
    saveCart(cart);
}
function removeFromCart(id) {
    let cart = getCart().filter(p => p.id !== id);
    saveCart(cart);
}
function updateCartQty(id, qty) {
    let cart = getCart();
    const item = cart.find(p => p.id === id);
    if (item) item.qty = qty;
    saveCart(cart);
}
