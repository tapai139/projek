
// =====================================
// 1. DATA PRODUK KOPI
// =====================================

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

// =====================================
// 2. VARIABEL UTAMA
// =====================================

let cart = [];
let accounts = [];
let currentUser = null;

let selectedCategory = "Semua";

// =====================================
// 3. FORMAT HARGA RUPIAH
// =====================================

function formatRupiah(angka) {
    return angka.toLocaleString("id-ID");
}

// =====================================
// 4. MENAMPILKAN PRODUK
// =====================================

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

// =====================================
// 5. FILTER KATEGORI PRODUK
// =====================================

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

// =====================================
// 6. TAMBAH KE KERANJANG
// =====================================

function addToCart(id) {

    const product = products.find(function(item) {
        return item.id === id;
    });

    if (!product) {
        return;
    }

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

    alert(product.name + " berhasil ditambahkan!");

}

// =====================================
// 7. MENAMPILKAN KERANJANG
// =====================================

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
            <span>
                ${item.name} (${item.quantity}x)
            </span>

            <span>
                Rp ${formatRupiah(subtotal)}
            </span>

            <button onclick="removeFromCart(${item.id})">
                Hapus
            </button>
        `;

        cartList.appendChild(row);

    });

    totalElement.textContent = formatRupiah(total);

}

// =====================================
// 8. MENGHAPUS PRODUK
// =====================================

function removeFromCart(id) {

    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    displayCart();

}

// =====================================
// 9. CHECKOUT
// =====================================

function checkout() {

    if (cart.length === 0) {

        alert("Keranjang masih kosong!");

        return;

    }

    if (!currentUser) {

        alert("Silakan login terlebih dahulu!");

        document.getElementById("akun").hidden = false;

        document.getElementById("login-form").hidden = false;

        document.getElementById("register-form").hidden = true;

        document.getElementById("judul-akun").textContent = "Login Pengguna";

        document.getElementById("pesan-akun").textContent =
            "Login diperlukan untuk checkout.";

        document.getElementById("akun").scrollIntoView();

        return;

    }

    let total = 0;

    cart.forEach(function(item) {

        total += item.price * item.quantity;

    });

    const konfirmasi = confirm(
        "Nama Pembeli: " + currentUser.nama +
        "\nTotal Belanja: Rp " + formatRupiah(total) +
        "\n\nApakah Anda ingin melanjutkan checkout?"
    );

    if (konfirmasi) {

        alert("Terima kasih " + currentUser.nama +
              " telah berbelanja di Kopi Nusantara!");

        cart = [];

        displayCart();

    }

}

// =====================================
// 10. TOMBOL CHECKOUT
// =====================================

document.getElementById("checkout-btn")
    .addEventListener("click", checkout);

// =====================================
// 11. FITUR LOGIN DAN REGISTRASI
// =====================================

const akunSection = document.getElementById("akun");

const loginLink = document.getElementById("login-link");

const logoutBtn = document.getElementById("logout-btn");

const loginForm = document.getElementById("login-form");

const registerForm = document.getElementById("register-form");

const judulAkun = document.getElementById("judul-akun");

const pesanAkun = document.getElementById("pesan-akun");

// =====================================
// 12. MEMBUKA HALAMAN LOGIN
// =====================================

loginLink.addEventListener("click", function(event) {

    if (currentUser) {
        return;
    }

    event.preventDefault();

    akunSection.hidden = false;

    loginForm.hidden = false;

    registerForm.hidden = true;

    judulAkun.textContent = "Login Pengguna";

    pesanAkun.textContent = "";

    akunSection.scrollIntoView();

});

// =====================================
// 13. PINDAH KE REGISTRASI
// =====================================

document.getElementById("show-register")
    .addEventListener("click", function(event) {

        event.preventDefault();

        loginForm.hidden = true;

        registerForm.hidden = false;

        judulAkun.textContent = "Daftar Akun";

        pesanAkun.textContent = "";

    });

// =====================================
// 14. PINDAH KE LOGIN
// =====================================

document.getElementById("show-login")
    .addEventListener("click", function(event) {

        event.preventDefault();

        registerForm.hidden = true;

        loginForm.hidden = false;

        judulAkun.textContent = "Login Pengguna";

        pesanAkun.textContent = "";

    });

// =====================================
// 15. PROSES REGISTRASI
// =====================================

registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const nama = document.getElementById("register-name")
        .value.trim();

    const email = document.getElementById("register-email")
        .value.trim().toLowerCase();

    const password = document.getElementById("register-password")
        .value;

    const akunAda = accounts.find(function(user) {

        return user.email === email;

    });

    if (akunAda) {

        pesanAkun.textContent = "Email sudah terdaftar!";

        return;

    }

    accounts.push({

        nama: nama,

        email: email,

        password: password

    });

    alert("Registrasi berhasil! Silakan login.");

    registerForm.reset();

    registerForm.hidden = true;

    loginForm.hidden = false;

    judulAkun.textContent = "Login Pengguna";

    pesanAkun.textContent = "Silakan login menggunakan akun Anda.";

});

// =====================================
// 16. PROSES LOGIN
// =====================================

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("login-email")
        .value.trim().toLowerCase();

    const password = document.getElementById("login-password")
        .value;

    const user = accounts.find(function(account) {

        return account.email === email &&
               account.password === password;

    });

    if (!user) {

        pesanAkun.textContent = "Email atau password salah!";

        return;

    }

    currentUser = user;

    alert("Selamat datang, " + currentUser.nama + "!");

    loginForm.reset();

    akunSection.hidden = true;

    loginLink.textContent = "Halo, " + currentUser.nama;

    loginLink.removeAttribute("href");

    logoutBtn.hidden = false;

});

// =====================================
// 17. PROSES LOGOUT
// =====================================

logoutBtn.addEventListener("click", function() {

    currentUser = null;

    loginLink.textContent = "Login / Daftar";

    loginLink.href = "#akun";

    logoutBtn.hidden = true;

    akunSection.hidden = true;

    alert("Anda berhasil logout!");

});

// =====================================
// 18. MENJALANKAN WEBSITE
// =====================================

displayProducts();

displayCart();
