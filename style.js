
// =====================================
// 1. KONEKSI KE SUPABASE
// =====================================

const SUPABASE_URL = "MASUKKAN_PROJECT_URL";
const SUPABASE_KEY = "MASUKKAN_PUBLISHABLE_KEY";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// =====================================
// 2. DATA PRODUK
// =====================================

const produk = [
    {
        id: 1,
        nama: "Kopi Arabika",
        kategori: "Arabika",
        harga: 50000,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500"
    },
    {
        id: 2,
        nama: "Kopi Robusta",
        kategori: "Robusta",
        harga: 40000,
        image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500"
    },
    {
        id: 3,
        nama: "Kopi Gayo",
        kategori: "Gayo",
        harga: 65000,
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500"
    },
    {
        id: 4,
        nama: "Kopi Toraja",
        kategori: "Toraja",
        harga: 60000,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500"
    },
    {
        id: 5,
        nama: "Kopi Luwak",
        kategori: "Luwak",
        harga: 100000,
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500"
    }
];

// =====================================
// 3. VARIABEL WEBSITE
// =====================================

let keranjang = [];
let currentUser = null;
let authMode = "login";

// =====================================
// 4. FORMAT RUPIAH
// =====================================

function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);
}

// =====================================
// 5. MENAMPILKAN PRODUK
// =====================================

function tampilkanProduk(data = produk) {
    const container = document.getElementById("produkContainer");

    container.innerHTML = data.map(item => `
        <div class="produk-card">
            <img
                src="${item.image}"
                alt="${item.nama}"
                loading="lazy"
                onerror="this.src='https://placehold.co/500x300?text=Foto+Kopi'"
            >

            <div class="produk-info">
                <h3>${item.nama}</h3>
                <p>Kategori: ${item.kategori}</p>
                <p class="harga">${formatRupiah(item.harga)}</p>

                <button onclick="tambahKeranjang(${item.id})">
                    + Tambah ke Keranjang
                </button>
            </div>
        </div>
    `).join("");
}

// =====================================
// 6. FILTER PRODUK
// =====================================

function filterProduk(kategori) {
    if (kategori === "Semua") {
        tampilkanProduk();
    } else {
        const hasil = produk.filter(item =>
            item.kategori === kategori
        );

        tampilkanProduk(hasil);
    }
}

// =====================================
// 7. KERANJANG BELANJA
// =====================================

function tambahKeranjang(id) {
    const item = keranjang.find(p => p.id === id);

    if (item) {
        item.jumlah++;
    } else {
        keranjang.push({
            id: id,
            jumlah: 1
        });
    }

    tampilkanKeranjang();
    alert("Produk berhasil ditambahkan ke keranjang!");
}

function tampilkanKeranjang() {
    const container = document.getElementById("isiKeranjang");
    const totalElement = document.getElementById("totalHarga");

    if (keranjang.length === 0) {
        container.innerHTML = "<p>Keranjang masih kosong.</p>";
        totalElement.textContent = formatRupiah(0);
        return;
    }

    let total = 0;

    container.innerHTML = keranjang.map(item => {
        const data = produk.find(p => p.id === item.id);
        const subtotal = data.harga * item.jumlah;

        total += subtotal;

        return `
            <div class="item-keranjang">
                <div>
                    <strong>${data.nama}</strong>
                    <p>${formatRupiah(data.harga)} x ${item.jumlah}</p>
                    <p>Subtotal: ${formatRupiah(subtotal)}</p>
                </div>

                <button onclick="hapusKeranjang(${item.id})">
                    Hapus
                </button>
            </div>
        `;
    }).join("");

    totalElement.textContent = formatRupiah(total);
}

function hapusKeranjang(id) {
    keranjang = keranjang.filter(item => item.id !== id);
    tampilkanKeranjang();
}

// =====================================
// 8. MENAMPILKAN FORM LOGIN
// =====================================

function showLogin() {
    authMode = "login";

    document.getElementById("authSection").hidden = false;
    document.getElementById("authTitle").textContent = "Login";
    document.getElementById("authSubmit").textContent = "Login";

    const namaInput = document.getElementById("nama");
    namaInput.hidden = true;
    namaInput.required = false;

    document.getElementById("password").autocomplete = "current-password";

    document.getElementById("authSwitch").innerHTML = `
        Belum punya akun?
        <a href="#" onclick="showRegister(event)">Daftar di sini</a>
    `;

    document.getElementById("authForm").reset();
    document.getElementById("authSection").scrollIntoView();
}

// =====================================
// 9. MENAMPILKAN FORM REGISTER
// =====================================

function showRegister(event) {
    if (event) event.preventDefault();

    authMode = "register";

    document.getElementById("authSection").hidden = false;
    document.getElementById("authTitle").textContent = "Daftar Akun";
    document.getElementById("authSubmit").textContent = "Daftar";

    const namaInput = document.getElementById("nama");
    namaInput.hidden = false;
    namaInput.required = true;

    document.getElementById("password").autocomplete = "new-password";

    document.getElementById("authSwitch").innerHTML = `
        Sudah punya akun?
        <a href="#" onclick="showLogin()">Login di sini</a>
    `;

    document.getElementById("authForm").reset();
    document.getElementById("authSection").scrollIntoView();
}

// =====================================
// 10. PROSES REGISTER DAN LOGIN SUPABASE
// =====================================

document.getElementById("authForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const tombol = document.getElementById("authSubmit");
    tombol.disabled = true;

    try {
        if (authMode === "register") {

            if (!nama) {
                alert("Nama harus diisi!");
                return;
            }

            // REGISTRASI KE SUPABASE AUTH
            const { data, error } = await supabaseClient.auth.signUp({
                email: email,
                password: password,
                options: {
                    data: {
                        full_name: nama
                    },
                    emailRedirectTo: window.location.origin + window.location.pathname
                }
            });

            if (error) throw error;

            if (data.session) {
                alert("Pendaftaran berhasil! Kamu sudah login.");
                closeAuth();
            } else {
                alert(
                    "Pendaftaran berhasil! Silakan periksa email untuk verifikasi akun sebelum login."
                );
                showLogin();
            }

        } else {

            // LOGIN KE SUPABASE AUTH
            const { data, error } = await supabaseClient.auth.signInWithPassword({
                email: email,
                password: password
            });

            if (error) throw error;

            currentUser = data.user;

            alert("Login berhasil! Selamat datang.");
            updateTampilanLogin();
            closeAuth();
        }

    } catch (error) {
        alert("Terjadi kesalahan: " + error.message);
    } finally {
        tombol.disabled = false;
    }
});

// =====================================
// 11. UPDATE TAMPILAN LOGIN
// =====================================

function updateTampilanLogin() {
    const loginBtn = document.getElementById("loginBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const userInfo = document.getElementById("userInfo");

    if (currentUser) {
        loginBtn.hidden = true;
        logoutBtn.hidden = false;

        const nama =
            currentUser.user_metadata?.full_name ||
            currentUser.email;

        userInfo.textContent = "Halo, " + nama;
    } else {
        loginBtn.hidden = false;
        logoutBtn.hidden = true;
        userInfo.textContent = "";
    }
}

// =====================================
// 12. LOGOUT SUPABASE
// =====================================

async function logout() {
    const { error } = await supabaseClient.auth.signOut({
        scope: "local"
    });

    if (error) {
        alert("Gagal logout: " + error.message);
        return;
    }

    currentUser = null;
    updateTampilanLogin();

    alert("Berhasil logout.");
}

// =====================================
// 13. MENUTUP FORM
// =====================================

function closeAuth() {
    document.getElementById("authSection").hidden = true;
}

// =====================================
// 14. CHECKOUT
// =====================================

function checkout() {
    if (keranjang.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    if (!currentUser) {
        alert("Silakan login terlebih dahulu sebelum checkout.");
        showLogin();
        return;
    }

    let total = 0;

    keranjang.forEach(item => {
        const data = produk.find(p => p.id === item.id);
        total += data.harga * item.jumlah;
    });

    const konfirmasi = confirm(
        "Halo " +
        (currentUser.user_metadata?.full_name || currentUser.email) +
        "\nTotal belanja: " + formatRupiah(total) +
        "\nApakah ingin melanjutkan checkout?"
    );

    if (konfirmasi) {
        alert("Checkout berhasil! Terima kasih sudah berbelanja.");

        keranjang = [];
        tampilkanKeranjang();
    }
}

// =====================================
// 15. MEMERIKSA STATUS LOGIN
// =====================================

// Mengambil sesi yang tersimpan
async function cekSesiLogin() {
    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
        console.error("Gagal memeriksa sesi:", error.message);
        return;
    }

    currentUser = data.session ? data.session.user : null;
    updateTampilanLogin();
}

// Mendengarkan perubahan status autentikasi
supabaseClient.auth.onAuthStateChange((event, session) => {
    currentUser = session ? session.user : null;
    updateTampilanLogin();
});

// =====================================
// 16. MENJALANKAN WEBSITE
// =====================================

tampilkanProduk();
tampilkanKeranjang();
cekSesiLogin();
