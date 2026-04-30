// script.js — TRIP Lombok (versi dengan backend PHP/MySQL)

let isLoggedIn = false;
let currentUser = null;

document.addEventListener('DOMContentLoaded', function () {

    const modal = document.getElementById('loginModal');

    // Cek status login dari localStorage
    if (localStorage.getItem('isLoggedIn') === 'true') {
        isLoggedIn = true;
        currentUser = JSON.parse(localStorage.getItem('currentUser'));
        updateUIAfterLogin();
    } else {
        modal.style.display = 'flex';
    }

    // Tombol close modal
    document.querySelector('.close-btn').addEventListener('click', function () {
        if (!isLoggedIn) {
            alert('Anda harus login atau pilih Guest untuk melanjutkan.');
        } else {
            modal.style.display = 'none';
        }
    });

    // ===== LOGIN =====
    window.loginUser = async function () {
        const email    = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        const errorMsg = document.getElementById('loginError');
        errorMsg.textContent = '';

        if (!email || !password) {
            errorMsg.textContent = 'Email dan password wajib diisi.';
            return;
        }

        try {
            const res  = await fetch('api/login.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            const data = await res.json();

            if (data.status === 'success') {
                isLoggedIn  = true;
                currentUser = data.user;

                localStorage.setItem('isLoggedIn',   'true');
                localStorage.setItem('currentUser',  JSON.stringify(data.user));

                modal.style.display = 'none';
                updateUIAfterLogin();
                alert(`Selamat datang kembali, ${data.user.name}!`);
            } else {
                errorMsg.textContent = data.message;
            }
        } catch (err) {
            errorMsg.textContent = 'Gagal menghubungi server. Pastikan XAMPP aktif.';
        }
    };

    // ===== REGISTER =====
    window.registerUser = async function () {
        const name     = document.getElementById('regName').value.trim();
        const email    = document.getElementById('regEmail').value.trim();
        const password = document.getElementById('regPassword').value;
        const errorMsg = document.getElementById('registerError');
        errorMsg.textContent = '';

        if (!name || !email || !password) {
            errorMsg.textContent = 'Semua field wajib diisi.';
            return;
        }

        try {
            const res  = await fetch('api/register.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password }),
            });
            const data = await res.json();

            if (data.status === 'success') {
                alert('Pendaftaran berhasil! Silakan login.');
                showTab(0);
            } else {
                errorMsg.textContent = data.message;
            }
        } catch (err) {
            errorMsg.textContent = 'Gagal menghubungi server. Pastikan XAMPP aktif.';
        }
    };

    // ===== GUEST =====
    window.continueAsGuest = function () {
        isLoggedIn = false;
        document.getElementById('loginModal').style.display = 'none';
        alert('Anda melanjutkan sebagai Guest. Anda bisa melihat mobil, tapi tidak bisa memesan.');
        disableBookingButtons();
    };

    // ===== LUPA PASSWORD =====
    window.forgotPassword = function () {
        alert('Fitur Lupa Password sedang dalam pengembangan.');
    };

    // ===== TAB SWITCH =====
    window.showTab = function (tabIndex) {
        document.getElementById('loginForm').style.display    = tabIndex === 0 ? 'block' : 'none';
        document.getElementById('registerForm').style.display = tabIndex === 1 ? 'block' : 'none';
        document.querySelectorAll('.tab-btn').forEach((tab, i) => {
            tab.classList.toggle('active', i === tabIndex);
        });
    };

    // ===== DISABLE TOMBOL PESAN JIKA BELUM LOGIN =====
    function disableBookingButtons() {
        document.querySelectorAll('.book, .div-button-pesan').forEach(btn => {
            if (!isLoggedIn) {
                btn.style.opacity = '0.6';
                btn.style.cursor  = 'not-allowed';
                btn.title = 'Silakan login terlebih dahulu untuk memesan';
                btn.addEventListener('click', function (e) {
                    if (!isLoggedIn) {
                        e.preventDefault();
                        document.getElementById('loginModal').style.display = 'flex';
                    }
                });
            }
        });
    }

    // ===== UPDATE UI SETELAH LOGIN =====
    function updateUIAfterLogin() {
        const headerBtn = document.querySelector('.header-kanan button');
        if (headerBtn && currentUser) {
            headerBtn.textContent = currentUser.name;
        }
        // Aktifkan tombol pesan
        document.querySelectorAll('.book, .div-button-pesan').forEach(btn => {
            btn.style.opacity = '1';
            btn.style.cursor  = 'pointer';
            btn.title = '';
        });
    }

    // Tombol Pesan di header
    const headerPesanBtn = document.querySelector('.header-kanan button');
    if (headerPesanBtn) {
        headerPesanBtn.addEventListener('click', function () {
            if (isLoggedIn) {
                alert('Menuju halaman pemesanan...');
            } else {
                document.getElementById('loginModal').style.display = 'flex';
            }
        });
    }

    disableBookingButtons();
    console.log('Sistem Login TRIP Lombok (PHP/MySQL) telah aktif!');
});
