
// PRODUCT DETAILS

const products = [
    {
        id: 1,
        name: "Elegant Floral Dress",
        category: "women",
        price: 1499,
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600"
    },
    {
        id: 2,
        name: "Classic Party Wear",
        category: "women",
        price: 1899,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"
    },
    {
        id: 3,
        name: "Summer Casual Dress",
        category: "women",
        price: 999,
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600"
    },
    {
        id: 4,
        name: "Premium Ethnic Wear",
        category: "women",
        price: 2199,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600"
    },
    {
        id: 5,
        name: "Men's Formal Shirt",
        category: "men",
        price: 1199,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600"
    },
    {
        id: 6,
        name: "Casual Men's Outfit",
        category: "men",
        price: 1599,
        image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600"
    },
    {
        id: 7,
        name: "Men's Stylish Jacket",
        category: "men",
        price: 2499,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
    },
    {
        id: 8,
        name: "Classic T-Shirt",
        category: "men",
        price: 699,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        id: 9,
        name: "Kids Party Dress",
        category: "kids",
        price: 899,
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600"
    },
    {
        id: 10,
        name: "Cute Kids Outfit",
        category: "kids",
        price: 699,
        image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=600"
    },
    {
        id: 11,
        name: "Kids Casual Wear",
        category: "kids",
        price: 599,
        image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=600"
    },
    {
        id: 12,
        name: "Kids Fashion Set",
        category: "kids",
        price: 1099,
        image: "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=600"
    }
];

// SHOPPING CART

let cart = [];

// DISPLAY PRODUCTS

function displayProducts() {

    const categories = ["women", "men", "kids"];

    categories.forEach(category => {

        const container =
            document.getElementById(category + "-products");

        const categoryProducts = products.filter(
            product => product.category === category
        );

        container.innerHTML = categoryProducts.map(product => `

            <div class="product-card">

                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p class="price">
                        ₹${product.price.toLocaleString("en-IN")}
                    </p>

                    <button class="add-btn"
                        onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>

                </div>
            </div>

        `).join("");

    });
}

// ADD TO CART

function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    alert(product.name + " added to your cart!");
}

// UPDATE CART

function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const cartTotal = document.getElementById("cart-total");

    let count = 0;
    let total = 0;

    cart.forEach(item => {
        count += item.quantity;
        total += item.price * item.quantity;
    });

    cartCount.innerText = count;

    cartTotal.innerText = total.toLocaleString("en-IN");

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your shopping bag is empty.</p>';

        return;
    }

    cartItems.innerHTML = cart.map(item => `

        <div class="cart-item">

            <div>
                <h4>${item.name}</h4>
                <p>₹${item.price.toLocaleString("en-IN")}</p>
            </div>

            <div class="quantity-controls">

                <button onclick="changeQuantity(${item.id}, -1)">−</button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${item.id}, 1)">+</button>

            </div>

        </div>

    `).join("");

}

// CHANGE QUANTITY

function changeQuantity(id, amount) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
}

// OPEN CART

function toggleCart() {

    document.getElementById("cart-panel")
        .classList.toggle("active");

    document.getElementById("cart-overlay")
        .classList.toggle("active");

}

// CLOSE CART

function closeCart() {

    document.getElementById("cart-panel")
        .classList.remove("active");

    document.getElementById("cart-overlay")
        .classList.remove("active");

}

// PLACE ORDER

function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert(
        "Thank you for shopping with Fashion Hub!\n" +
        "Your cart total is ₹" +
        cart.reduce((sum, item) =>
            sum + item.price * item.quantity, 0
        ).toLocaleString("en-IN") +
        "\nThis is a demo website. Online payment is not connected."
    );

}

// LOAD PRODUCTS WHEN WEBSITE OPENS

displayProducts();
updateCart();
