let checkoutItems = JSON.parse(sessionStorage.getItem("shopzoneCheckoutItems") || "[]");
const checkoutForm = document.getElementById("checkoutForm");
const orderSummary = document.querySelector(".order-summary");
const emptyCheckout = document.getElementById("emptyCheckout");
const summaryItems = document.getElementById("summaryItems");

function formatPrice(price) {
    return `₹${price.toLocaleString("en-IN")}`;
}

function renderOrderSummary() {
    const itemCount = checkoutItems.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = checkoutItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const delivery = subtotal >= 2000 ? 0 : 99;
    const total = subtotal + delivery;

    summaryItems.innerHTML = checkoutItems.map((item) => `
        <div class="summary-item">
            <img src="${item.image}" alt="" loading="lazy">
            <div>
                <p class="summary-item-name">${item.name}</p>
                <span class="summary-item-quantity">Qty: ${item.quantity}</span>
                <button class="remove-item-button" type="button" data-remove-item="${item.id}" aria-label="Remove ${item.name} from checkout">Remove</button>
            </div>
            <strong class="summary-item-price">${formatPrice(item.price * item.quantity)}</strong>
        </div>
    `).join("");

    document.getElementById("itemCount").textContent = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;
    document.getElementById("subtotalAmount").textContent = formatPrice(subtotal);
    document.getElementById("deliveryAmount").textContent = delivery === 0 ? "Free" : formatPrice(delivery);
    document.getElementById("grandTotal").textContent = formatPrice(total);
    document.getElementById("buttonTotal").textContent = `· ${formatPrice(total)}`;
    document.getElementById("deliveryNote").textContent = delivery === 0
        ? "Your order qualifies for free delivery."
        : "Add items worth ₹2,000 for free delivery.";
}

function showEmptyCheckout() {
    checkoutForm.hidden = true;
    orderSummary.hidden = true;
    emptyCheckout.hidden = false;
}

if (checkoutItems.length === 0) {
    showEmptyCheckout();
} else {
    renderOrderSummary();
}

summaryItems.addEventListener("click", (event) => {
    const removeButton = event.target.closest("[data-remove-item]");
    if (!removeButton) return;

    const itemId = Number(removeButton.dataset.removeItem);
    checkoutItems = checkoutItems.filter((item) => item.id !== itemId);

    const cart = JSON.parse(localStorage.getItem("shopzoneCart") || "{}");
    delete cart[String(itemId)];
    localStorage.setItem("shopzoneCart", JSON.stringify(cart));

    if (checkoutItems.length === 0) {
        sessionStorage.removeItem("shopzoneCheckoutItems");
        showEmptyCheckout();
        return;
    }

    sessionStorage.setItem("shopzoneCheckoutItems", JSON.stringify(checkoutItems));
    renderOrderSummary();
});

document.getElementById("cancelCartBtn").addEventListener("click", () => {
    if (!window.confirm("Cancel this cart and remove all items?")) return;

    localStorage.removeItem("shopzoneCart");
    sessionStorage.removeItem("shopzoneCheckoutItems");
    window.location.href = "shopzone.html";
});

checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (checkoutItems.length === 0) return;

    document.getElementById("confirmationName").textContent = document.getElementById("customerName").value.trim();
    checkoutForm.hidden = true;
    orderSummary.hidden = true;
    document.getElementById("orderConfirmation").hidden = false;
    localStorage.removeItem("shopzoneCart");
    sessionStorage.removeItem("shopzoneCheckoutItems");
});
