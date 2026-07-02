document.addEventListener("DOMContentLoaded", () => {
    const products = [
        {
            id: 1,
            name: "Headphones",
            price: 29.99,
            image: "https://imgs.search.brave.com/WphAT3NctIamLMCSto-pi_wX0CZ4iLRXE8MVfkK6AAA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTEv/NzY3LzYxNy9zbWFs/bC9tb2Rlcm4tc2ls/dmVyLWhlYWRwaG9u/ZXMtZm9yLWF1ZGlv/cGhpbGVzLWZyZWUt/cG5nLnBuZw"
        },
        {
            id: 2,
            name: "Smart Watch",
            price: 59.99,
            image: "https://imgs.search.brave.com/_h83iQIbafTjP1k-6q6PmD2eWW7gFmdDuf4a19OxN98/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9oYW1t/ZXJvbmxpbmUuaW4v/Y2RuL3Nob3AvZmls/ZXMvMDFfOGYxMzI2/MmMtYjFhMy00NzVi/LTgwYTQtYmJlYjgw/OWVhNDMyLndlYnA_/dj0xNjk5MzU4MDQ1/JndpZHRoPTEwODA"
        },
        {
            id: 3,
            name: "Laptop Bag",
            price: 49.95,
            image: "https://imgs.search.brave.com/0NqBsntcpdzVRi5lTvhovlQDXQdYfisCcWgYgRkb0KE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9sYXB0b3AtYmFn/LWRpc3BsYXktd2hp/dGUtYmFja2dyb3Vu/ZF84OTM2MTAtMTcx/MTQuanBnP3NlbXQ9/YWlzX2h5YnJpZCZ3/PTc0MA"
        }
    ];
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const productList = document.getElementById("product-list");
    const cartItems = document.getElementById("cart-items");
    const emptyCart = document.getElementById("empty-cart");
    const cartTotal = document.getElementById("cart-total");
    const totalPriceElement = document.getElementById("total-price");
    const checkoutBtn = document.getElementById("checkout");
    const cartCount = document.getElementById("cart-count");
    function saveCart() {
        localStorage.setItem("cart", JSON.stringify(cart));
    }
    products.forEach(product => {
        const productDiv = document.createElement("div");
        productDiv.classList.add("product");
        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>$${product.price.toFixed(2)}</p>
                <button data-id="${product.id}">
                    Add To Cart
                </button>
            </div>
        `;
        productList.appendChild(productDiv);
    });
    productList.addEventListener("click", (e) => {
        if (e.target.tagName === "BUTTON") {
            const productId = parseInt(
                e.target.getAttribute("data-id")
            );
            const product = products.find(
                p => p.id === productId
            );
            addToCart(product);
        }
    });
    function addToCart(product) {
        cart.push(product);
        saveCart();
        renderCart();
    }
    function removeFromCart(index) {
        cart.splice(index, 1);
        saveCart();
        renderCart();
    }
    function renderCart() {
        cartItems.innerHTML = "";
        let totalPrice = 0;
        cartCount.textContent = cart.length;
        if (cart.length > 0) {
            emptyCart.classList.add("hidden");
            cartTotal.classList.remove("hidden");
            cart.forEach((item, index) => {
                totalPrice += item.price;
                const cartItem = document.createElement("div");
                cartItem.classList.add("cart-item");
                cartItem.innerHTML = `
                    <span>
                        ${item.name}
                        - $${item.price.toFixed(2)}
                    </span>
                    <button class="remove-btn"
                            data-index="${index}">
                        Remove
                    </button>
                `;
                cartItems.appendChild(cartItem);
            });
            totalPriceElement.textContent =
                `$${totalPrice.toFixed(2)}`;
        } else {
            cartItems.innerHTML =
                `<p id="empty-cart">Your cart is empty.</p>`;
            cartTotal.classList.add("hidden");
            totalPriceElement.textContent = "$0.00";
        }
    }
    cartItems.addEventListener("click", (e) => {
        if (e.target.classList.contains("remove-btn")) {
            const index = parseInt(
                e.target.getAttribute("data-index")
            );
            removeFromCart(index);
        }
    });
    checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Cart is Empty!");
            return;
        }
        alert("🎉 Order Placed Successfully!");
        cart.length = 0;
        saveCart();
        renderCart();
    });
    renderCart();
});