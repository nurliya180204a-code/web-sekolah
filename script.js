/* 
   KODE JAVASCRIPT UTUH - MAS SABILIL MUKARROMAH
   Fungsi: Slider, Menu Toggle, Dropdown, Modal, & Smooth Scroll
*/

// --- 1. PENGATURAN SLIDER ---
let index = 0;
const slides = document.getElementById("slides");
const totalSlides = slides ? slides.children.length : 0;
const dotsContainer = document.getElementById("dots");

// Membuat dots secara otomatis berdasarkan jumlah gambar
if (dotsContainer) {
    for (let i = 0; i < totalSlides; i++) {
        let dot = document.createElement("span");
        dot.onclick = () => goToSlide(i);
        dotsContainer.appendChild(dot);
    }
}

function updateSlider() {
    if (!slides) return;
    slides.style.transform = `translateX(-${index * 100}%)`;
    
    // Update status aktif pada dots
    let dots = document.querySelectorAll(".dots span");
    dots.forEach((d, i) => {
        d.classList.toggle("active", i === index);
    });
}

function nextSlide() {
    index = (index + 1) % totalSlides;
    updateSlider();
}

function prevSlide() {
    index = (index - 1 + totalSlides) % totalSlides;
    updateSlider();
}

function goToSlide(i) {
    index = i;
    updateSlider();
}

// Auto slide setiap 5 detik
let autoSlide = setInterval(nextSlide, 5000);

// Berhenti geser saat kursor di atas slider
const sliderArea = document.querySelector('.slider');
if (sliderArea) {
    sliderArea.addEventListener('mouseenter', () => clearInterval(autoSlide));
    sliderArea.addEventListener('mouseleave', () => autoSlide = setInterval(nextSlide, 5000));
}


// --- 2. NAVIGASI & MENU ---
function toggleMenu() {
    const menu = document.getElementById("menuFull");
    menu.style.display = "flex";
    document.body.style.overflow = "hidden"; // Kunci scroll layar
}

function closeMenu() {
    const menu = document.getElementById("menuFull");
    menu.style.display = "none";
    document.body.style.overflow = "auto"; // Aktifkan scroll kembali
}

function toggleDropdown(id) {
    const sub = document.getElementById(id);
    // Tutup semua submenu lain terlebih dahulu (opsional)
    document.querySelectorAll('.submenu').forEach(item => {
        if (item.id !== id) item.style.display = "none";
    });
    // Toggle submenu yang diklik
    sub.style.display = (sub.style.display === "block") ? "none" : "block";
}

function setActive(el) {
    document.querySelectorAll(".menu-full li").forEach(i => {
        i.classList.remove("active-menu");
    });
    el.classList.add("active-menu");
}


// --- 3. SISTEM MODAL (POPUP) ---
function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.style.display = "flex";
        document.body.style.overflow = "hidden";
    }
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

// Menutup modal jika user klik di area luar kotak putih
window.onclick = function(event) {
    if (event.target.classList.contains('modal-overlay')) {
        event.target.style.display = "none";
        document.body.style.overflow = "auto";
    }
}


// --- 4. FITUR LOGIN ---
function toggleLogin() {
    const box = document.getElementById("loginBox");
    box.style.display = (box.style.display === "block") ? "none" : "block";
}

function login() {
    const user = document.querySelector('#loginBox input[type="text"]').value;
    if (user === "") {
        alert("Silakan masukkan username!");
    } else {
        alert("Selamat datang, " + user + "!");
        closeMenu();
    }
}


// --- 5. INITIALIZE ---
document.addEventListener("DOMContentLoaded", () => {
    updateSlider();
    
    // Inisialisasi Back to Top
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTop.style.display = "flex";
            } else {
                backToTop.style.display = "none";
            }
        });
    }
});