const productPhoto = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

const products = [
    { id: 1, name: "Classic Denim Jacket", category: "fashion", price: 1899, badge: "Trending", image: productPhoto("photo-1551028719-00167b16eac5") },
    { id: 2, name: "Wireless Smartphone", category: "mobiles", price: 24999, badge: "Bestseller", image: productPhoto("photo-1511707171634-5f897ff02aa9") },
    { id: 3, name: "Wireless Headphones", category: "electronics", price: 2999, badge: "New", image: productPhoto("photo-1505740420928-5e560c06d30e") },
    { id: 4, name: "Luxury Beauty Set", category: "beauty", price: 1299, badge: "20% off", image: productPhoto("photo-1596462502278-27bfdc403348") },
    { id: 5, name: "Modern Table Lamp", category: "home", price: 1599, badge: "Popular", image: productPhoto("photo-1507473885765-e6ed057f782c") },
    { id: 6, name: "Smart Sports Watch", category: "electronics", price: 4499, badge: "Hot", image: productPhoto("photo-1523275335684-37898b6baf30") },
    { id: 7, name: "Premium Sunglasses", category: "fashion", price: 999, badge: "Sale", image: productPhoto("photo-1511499767150-a48a237f0083") },
    { id: 8, name: "5G Smartphone Pro", category: "mobiles", price: 32999, badge: "New", image: productPhoto("photo-1598327105666-5b89351aff97") },
    { id: 9, name: "Skincare Essentials", category: "beauty", price: 1799, badge: "Clean", image: productPhoto("photo-1608248543803-ba4f8c70ae0b") },
    { id: 10, name: "Ceramic Coffee Set", category: "home", price: 899, badge: "Kitchen", image: productPhoto("photo-1514228742587-6b1558fcca3d") },
    { id: 11, name: "Portable Speaker", category: "electronics", price: 2199, badge: "Audio", image: productPhoto("photo-1608043152269-423dbba4e7e1") },
    { id: 12, name: "Cotton Weekend Bag", category: "fashion", price: 1399, badge: "Travel", image: productPhoto("photo-1553062407-98eeb64c6a62") },
    { id: 13, name: "Canvas Everyday Sneakers", category: "fashion", price: 1799, badge: "New", image: productPhoto("photo-1542291026-7eec264c27ff") },
    { id: 14, name: "Soft Knit Sweater", category: "fashion", price: 2199, badge: "Cozy pick", image: productPhoto("photo-1576566588028-4147f3842f27") },
    { id: 15, name: "Compact 5G Phone", category: "mobiles", price: 18999, badge: "Value pick", image: productPhoto("photo-1511707171634-5f897ff02aa9") },
    { id: 16, name: "Fast USB-C Charger", category: "electronics", price: 1199, badge: "Bestseller", image: productPhoto("photo-1583863788434-e58a36330cf0") },
    { id: 17, name: "Bluetooth Earbuds", category: "electronics", price: 2499, badge: "Wireless", image: productPhoto("photo-1606220945770-b5b6c2c55bf1") },
    { id: 18, name: "Hydrating Face Cream", category: "beauty", price: 749, badge: "Daily care", image: productPhoto("photo-1608571423902-eed4a5ad8108") },
    { id: 19, name: "Everyday Makeup Kit", category: "beauty", price: 1599, badge: "Popular", image: productPhoto("photo-1522335789203-aabd1fc54bc9") },
    { id: 20, name: "Soft Cushion Pair", category: "home", price: 999, badge: "Home comfort", image: productPhoto("photo-1584100936595-c0654b55a2e2") },
    { id: 21, name: "Stainless Steel Bottle", category: "home", price: 599, badge: "Reusable", image: productPhoto("photo-1602143407151-7111542de6e8") },
    { id: 22, name: "Running Shoes", category: "footwear", price: 2899, badge: "Sport style", image: productPhoto("photo-1495555961986-6d4c1ecb7be3") },
    { id: 23, name: "Classic Slip-on Shoes", category: "footwear", price: 1499, badge: "Everyday", image: productPhoto("photo-1525966222134-fcfa99b8ae77") },
    { id: 24, name: "Non-slip Yoga Mat", category: "sports", price: 899, badge: "Wellness", image: productPhoto("photo-1544367567-0f2fcb009e0b") },
    { id: 25, name: "Training Football", category: "sports", price: 799, badge: "Outdoor fun", image: productPhoto("photo-1574629810360-7efbbe195018") },
    { id: 26, name: "The Secret Garden", category: "books", price: 399, badge: "Reader favorite", image: productPhoto("photo-1544947950-fa07a98d237f") },
    { id: 27, name: "Creative Ideas Journal", category: "books", price: 299, badge: "Write it down", image: productPhoto("photo-1517842645767-c639042777db") },
    { id: 28, name: "Colorful Building Blocks", category: "toys", price: 1299, badge: "Kids' favorite", image: productPhoto("photo-1599623560574-39d485900c95") },
    { id: 29, name: "Cuddly Teddy Bear", category: "toys", price: 899, badge: "Gift idea", image: productPhoto("photo-1559454403-b8fb88521f11") },
    { id: 30, name: "Organic Green Tea", category: "groceries", price: 349, badge: "Organic", image: productPhoto("photo-1544787219-7f47ccb76574") },
    { id: 31, name: "Roasted Coffee Beans", category: "groceries", price: 599, badge: "Fresh roast", image: productPhoto("photo-1442512595331-e89e73853f31") },
    { id: 32, name: "Crunchy Trail Mix", category: "groceries", price: 249, badge: "Snack time", image: productPhoto("photo-1490645935967-10de6ba17061") }
];

const productGrid = document.getElementById("productGrid");
const offerTrack = document.getElementById("offerTrack");
const searchInput = document.getElementById("searchInput");
const resultsCount = document.getElementById("resultsCount");
const sectionTitle = document.getElementById("sectionTitle");
const emptyState = document.getElementById("emptyState");
const cartCount = document.getElementById("cartCount");
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");

let activeCategory = "all";
let cart = JSON.parse(localStorage.getItem("shopzoneCart") || "{}");
let toastTimer;

function formatPrice(price) {
    return `₹${price.toLocaleString("en-IN")}`;
}

function renderProducts() {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = products.filter((product) => {
        const matchesCategory = activeCategory === "all" || product.category === activeCategory;
        const matchesSearch = product.name.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });

    productGrid.innerHTML = filtered.map((product) => `
        <article class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="badge">${product.badge}</span>
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-bottom">
                    <strong class="product-price">${formatPrice(product.price)}</strong>
                    <button class="add-button" type="button" data-add="${product.id}" aria-label="Add ${product.name} to cart">+</button>
                </div>
            </div>
        </article>
    `).join("");

    emptyState.hidden = filtered.length !== 0;
    resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? "product" : "products"}`;

    if (query) {
        sectionTitle.textContent = "Search results";
    } else if (activeCategory === "all") {
        sectionTitle.textContent = "Featured products";
    } else {
        sectionTitle.textContent = `${activeCategory} collection`;
    }
}

function renderOffers() {
    offerTrack.innerHTML = products.slice(0, 8).map((product) => `
        <article class="offer-card">
            <div class="offer-photo">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="offer-tag">${product.badge}</span>
            </div>
            <div class="offer-info">
                <p>${product.category}</p>
                <h3>${product.name}</h3>
                <div class="offer-bottom">
                    <strong>${formatPrice(product.price)}</strong>
                    <button class="offer-add-button" type="button" data-add="${product.id}" aria-label="Add ${product.name} to cart">+</button>
                </div>
            </div>
        </article>
    `).join("");
}

function saveCart() {
    localStorage.setItem("shopzoneCart", JSON.stringify(cart));
}

function getCartQuantity() {
    return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
}

function renderCart() {
    const entries = Object.entries(cart);
    cartCount.textContent = getCartQuantity();

    if (entries.length === 0) {
        cartItems.innerHTML = '<div class="cart-empty"><div><span style="font-size:3rem">🛒</span><p>Your cart is empty</p></div></div>';
        cartTotal.textContent = "₹0";
        document.getElementById("checkoutBtn").disabled = true;
        return;
    }

    let total = 0;
    cartItems.innerHTML = entries.map(([id, quantity]) => {
        const product = products.find((item) => item.id === Number(id));
        if (!product) return "";
        total += product.price * quantity;
        return `
            <div class="cart-item">
                <div class="cart-item-image"><img src="${product.image}" alt="" loading="lazy"></div>
                <div>
                    <h3>${product.name}</h3>
                    <strong>${formatPrice(product.price)}</strong>
                </div>
                <div class="quantity" aria-label="Quantity controls">
                    <button type="button" data-remove="${product.id}" aria-label="Remove one ${product.name}">−</button>
                    <span>${quantity}</span>
                    <button type="button" data-add="${product.id}" aria-label="Add one ${product.name}">+</button>
                </div>
            </div>
        `;
    }).join("");

    cartTotal.textContent = formatPrice(total);
    document.getElementById("checkoutBtn").disabled = false;
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function addToCart(id) {
    const key = String(id);
    cart[key] = (cart[key] || 0) + 1;
    saveCart();
    renderCart();
    const product = products.find((item) => item.id === id);
    showToast(`${product.name} added to cart`);
}

function removeFromCart(id) {
    const key = String(id);
    if (!cart[key]) return;
    cart[key] -= 1;
    if (cart[key] <= 0) delete cart[key];
    saveCart();
    renderCart();
}

function openCart() {
    cartPanel.classList.add("open");
    cartPanel.setAttribute("aria-hidden", "false");
    cartOverlay.hidden = false;
    document.body.style.overflow = "hidden";
}

function closeCart() {
    cartPanel.classList.remove("open");
    cartPanel.setAttribute("aria-hidden", "true");
    cartOverlay.hidden = true;
    document.body.style.overflow = "";
}

document.getElementById("categories").addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    document.querySelectorAll(".category").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderProducts();
});

searchInput.addEventListener("input", renderProducts);

productGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add]");
    if (button) addToCart(Number(button.dataset.add));
});

offerTrack.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add]");
    if (button) addToCart(Number(button.dataset.add));
});

document.getElementById("offersPrev").addEventListener("click", () => {
    offerTrack.scrollBy({ left: -offerTrack.clientWidth * 0.8, behavior: "smooth" });
});

document.getElementById("offersNext").addEventListener("click", () => {
    offerTrack.scrollBy({ left: offerTrack.clientWidth * 0.8, behavior: "smooth" });
});

cartItems.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add]");
    const removeButton = event.target.closest("[data-remove]");
    if (addButton) addToCart(Number(addButton.dataset.add));
    if (removeButton) removeFromCart(Number(removeButton.dataset.remove));
});

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeCart();
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (getCartQuantity() === 0) return;
    const checkoutItems = Object.entries(cart).map(([id, quantity]) => {
        const product = products.find((item) => item.id === Number(id));
        return product ? { ...product, quantity } : null;
    }).filter(Boolean);

    if (checkoutItems.length === 0) {
        showToast("Your cart has no valid items.");
        return;
    }

    sessionStorage.setItem("shopzoneCheckoutItems", JSON.stringify(checkoutItems));
    window.location.href = "checkout.html";
});

function applyTheme(theme) {
    const dark = theme === "dark";
    document.body.classList.toggle("dark", dark);
    document.getElementById("modeIcon").textContent = dark ? "☀" : "☾";
    document.getElementById("modeBtn").setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}

document.getElementById("modeBtn").addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem("shopzoneTheme", nextTheme);
    applyTheme(nextTheme);
});

applyTheme(localStorage.getItem("shopzoneTheme") || "light");
renderOffers();
renderProducts();
renderCart();
