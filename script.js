

const API_URL = "https://fakestoreapi.com/products";


let products = [];
let cart = [];


// DOM Selection


const productContainer = document.getElementById("products");
const loading = document.getElementById("loading");
const totalProducts = document.getElementById("totalProducts");
const averagePrice = document.getElementById("averagePrice");
const highestProduct = document.getElementById("highestProduct");
const lowestProduct = document.getElementById("lowestProduct");

// Fetch Products


function fetchProducts() {

    loading.innerHTML = "<h2>Loading Products...</h2>";

    fetch(API_URL)

        .then((response) => {

            if (!response.ok) {
                throw new Error("Failed to fetch products.");
            }

            return response.json();

        })

        .then((data) => {

            products = data;

            displayProducts(products);
            calculateStatistics();

        })

        .catch((error) => {

            productContainer.innerHTML = `
                <h2 style="color:red">
                    ${error.message}
                </h2>
            `;

        })

        .finally(() => {

            loading.innerHTML = `
                <h3 style="color:green">
                    Products Loaded Successfully
                </h3>
            `;

            setTimeout(() => {
                loading.innerHTML = "";
            }, 2000);

        });

}


// Display Products


const displayProducts = (productList) => {

    productContainer.innerHTML = "";

    productList.forEach((product) => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `

            <img src="${product.image}" alt="${product.title}">

            <h3>${product.title}</h3>

            <p>
                <strong>Price :</strong>
                $${product.price}
            </p>

            <p>
                <strong>Category :</strong>
                ${product.category}
            </p>

            <p>
                ⭐ ${product.rating.rate}
                (${product.rating.count} Reviews)
            </p>

            <button onclick="addToCart(${product.id})">
                Add To Cart
            </button>

        `;

        productContainer.appendChild(card);

    });

};

// Search + Category Filter

const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");

function searchProducts() {

    const searchText = searchInput.value.toLowerCase();

    const selectedCategory = categorySelect.value;

    const filteredProducts = products.filter(product => {

        const titleMatch = product.title
            .toLowerCase()
            .includes(searchText);

        const categoryMatch =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return titleMatch && categoryMatch;

    });

    displayProducts(filteredProducts);

}

searchInput.addEventListener("keyup", searchProducts);

categorySelect.addEventListener("change", searchProducts);

// Dummy Cart Function


function addToCart(id) {

    alert("Cart feature will be added in Part 5.");

}

// Load Products

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

// Add To Cart


function addToCart(id) {

    const product = products.find(product => product.id === id);

    cart.push(product);

    displayCart();
    calculateStatistics();

}

// Display Cart


function displayCart() {

    cartItems.innerHTML = "";

    cart.forEach((product, index) => {

        const item = document.createElement("div");

        item.className = "cartItem";

        item.innerHTML = `

            <span>

                ${product.title}

                <br>

                <strong>$${product.price}</strong>

            </span>

            <button
                class="removeBtn"
                onclick="removeFromCart(${index})">

                Remove

            </button>

        `;

        cartItems.appendChild(item);

    });

    updateCart();

}

// Update Cart


function updateCart() {

    cartCount.innerHTML = cart.length;

    const total = cart.reduce((sum, product) => {

        return sum + product.price;

    }, 0);

    cartTotal.innerHTML = total.toFixed(2);

}


// Remove Item

function removeFromCart(index) {

    cart = cart.filter((item, i) => {

        return i !== index;

    });

    displayCart();
    calculateStatistics();

}

fetchProducts();
function calculateStatistics() {

    if (cart.length === 0) {

        totalProducts.innerHTML = 0;
        averagePrice.innerHTML = "$0";
        highestProduct.innerHTML = "-";
        lowestProduct.innerHTML = "-";

        return;
    }

    totalProducts.innerHTML = cart.length;

    const totalPrice = cart.reduce((sum, product) => sum + product.price, 0);

    averagePrice.innerHTML =
        "$" + (totalPrice / cart.length).toFixed(2);

    const highest = [...cart].sort((a, b) => b.price - a.price)[0];

    highestProduct.innerHTML =
        `${highest.title} ($${highest.price})`;

    const lowest = [...cart].sort((a, b) => a.price - b.price)[0];

    lowestProduct.innerHTML =
        `${lowest.title} ($${lowest.price})`;

}
displayProducts(products);
calculateStatistics();
fetchProducts();