
let cart = [];
let total = 0;

// Add product to cart
function addToCart(name, price) {
    cart.push({ name, price });
    total += price;

    document.getElementById("cart-count").innerText =
        cart.length;

    document.getElementById("total").innerText =
        total;

    displayCart();

    alert(name + " added to cart!");
}

// Display cart items
function displayCart() {
    let cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        cartItems.innerHTML += `
            <p>
                ${item.name} - ₹${item.price}
                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </p>
        `;
    });
}

// Remove product
function removeItem(index) {
    total -= cart[index].price;

    cart.splice(index, 1);

    document.getElementById("cart-count").innerText =
        cart.length;

    document.getElementById("total").innerText =
        total;

    displayCart();
}

// Search products
function searchProducts() {
    let input = document.getElementById("search-input")
        .value.toLowerCase();

    let products = document.querySelectorAll(".product");

    products.forEach(product => {
        let name = product.querySelector("h3")
            .innerText.toLowerCase();

        product.style.display =
            name.includes(input) ? "block" : "none";
    });
}
