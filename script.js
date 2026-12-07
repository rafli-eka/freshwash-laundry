// FreshWash Laundry - JavaScript
// PENTING: Ganti nomor berikut dengan nomor WhatsApp admin.
// Format internasional tanpa tanda +, spasi, atau strip.
// Contoh Indonesia: 6281234567890
const WHATSAPP_NUMBER = "6281234567890";

const menuButton = document.getElementById("menuButton");
const menu = document.getElementById("menu");

if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    const isHidden = menu.classList.toggle("hidden");
    menuButton.setAttribute("aria-expanded", String(!isHidden));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.add("hidden");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// Tahun otomatis di footer
document.getElementById("year").textContent = new Date().getFullYear();

// FAQ accordion
document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const isActive = item.classList.toggle("active");
    button.setAttribute("aria-expanded", String(isActive));
    button.querySelector(".faq-symbol").textContent = isActive ? "−" : "+";
  });
});

// Tombol pilih paket mengisi pilihan layanan pada formulir
document.querySelectorAll(".order-link").forEach((link) => {
  link.addEventListener("click", () => {
    const selectedService = link.dataset.order;
    document.getElementById("service").value = selectedService;
  });
});

// Membuat tautan WhatsApp
function openWhatsApp(message) {
  if (WHATSAPP_NUMBER === "6281234567890") {
    alert("Demo portofolio: ganti WHATSAPP_NUMBER di js/script.js dengan nomor admin yang benar.");
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// Form pemesanan
const orderForm = document.getElementById("orderForm");
if (orderForm) {
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const service = document.getElementById("service").value;
    const weight = document.getElementById("weight").value;
    const notes = document.getElementById("notes").value.trim();

    if (!name || !service || !weight || Number(weight) < 1) {
      document.getElementById("formMessage").textContent = "Mohon lengkapi data pesanan dengan benar.";
      return;
    }

    const message =
      `Halo FreshWash, saya ingin memesan laundry.\n` +
      `Nama: ${name}\n` +
      `Layanan: ${service}\n` +
      `Perkiraan berat: ${weight} kg\n` +
      `Catatan: ${notes || "-"}`;

    openWhatsApp(message);
  });
}

// Tombol WhatsApp melayang
const floatingWhatsApp = document.getElementById("floatingWhatsApp");
if (floatingWhatsApp) {
  const greeting = "Halo FreshWash, saya ingin bertanya tentang layanan laundry.";
  floatingWhatsApp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(greeting)}`;
}
