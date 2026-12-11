
// DATA PRODUK
const products = [
    {
        id: 1,
        name: "Kopi Arabika",
        category: "Arabika",
        price: 45000,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500"
    },
    {
        id: 2,
        name: "Kopi Robusta",
        category: "Robusta",
        price: 35000,
        image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500"
    },
    {
        id: 3,
        name: "Kopi Gayo",
        category: "Gayo",
        price: 50000,
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500"
    },
    {
        id: 4,
        name: "Kopi Toraja",
        category: "Toraja",
        price: 55000,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500"
    },
    {
        id: 5,
        name: "Kopi Luwak",
        category: "Luwak",
        price: 85000,
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500"
    }
];

// KERANJANG
let cart = [];

// KATEGORI AKTIF
let selectedCategory = "Semua";

// FORMAT RUPIAH
function formatRupiah(angka) {
    return angka.toLocaleString("id-ID");
}

// MENAMPILKAN PRODUK
function displayProducts() {

    const productList = document.getElementById("product-list");

    productList.innerHTML = "";

    const filteredProducts = selectedCategory === "Semua"
        ? products
        : products.filter(function(product) {
            return product.category === selectedCategory;
        });

    filteredProducts.forEach(function(product) {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Rp ${formatRupiah(product.price)}</p>

            <button class="btn" onclick="addToCart(${product.id})">
                Tambah ke Keranjang
            </button>
        `;

        productList.appendChild(card);

    });
}

// FILTER KATEGORI
document.querySelectorAll(".filter-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        document.querySelectorAll(".filter-btn").forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayProducts();

    });

});

// TAMBAH KE KERANJANG
function addToCart(id) {

    const product = products.find(function(item) {
        return item.id === id;
    });

    if (!product) return;

    const existingItem = cart.find(function(item) {
        return item.id === id;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    displayCart();

}

// TAMPILKAN KERANJANG
function displayCart() {

    const cartList = document.getElementById("cart-list");
    const totalElement = document.getElementById("total");

    cartList.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartList.textContent = "Keranjang masih kosong.";
    }

    cart.forEach(function(item) {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        const row = document.createElement("div");

        row.className = "cart-item";

        row.innerHTML = `
            <span>${item.name} (${item.quantity}x)</span>

            <span>Rp ${formatRupiah(subtotal)}</span>

            <button onclick="removeFromCart(${item.id})">
                Hapus
            </button>
        `;

        cartList.appendChild(row);

    });

    totalElement.textContent = formatRupiah(total);

}

// HAPUS PRODUK
function removeFromCart(id) {

    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    displayCart();

}

// CHECKOUT
function checkout() {

    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    let total = 0;

    cart.forEach(function(item) {
        total += item.price * item.quantity;
    });

    const konfirmasi = confirm(
        "Total belanja Anda Rp " +
        formatRupiah(total) +
        ". Apakah ingin melanjutkan?"
    );

    if (konfirmasi) {

        alert("Terima kasih telah berbelanja di Kopi Nusantara!");

        cart = [];

        displayCart();

    }

}

// TOMBOL CHECKOUT
document.getElementById("checkout-btn")
    .addEventListener("click", checkout);

// JALANKAN WEBSITE
displayProducts();
displayCart();
