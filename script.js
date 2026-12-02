
// WHATSAPP CONFIGURATION
const whatsappNumber = "5500000000000";

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// CLOSE MOBILE MENU WHEN CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// WHATSAPP ORDER FUNCTION
function sendWhatsAppMessage(product) {
    const message = `Hello! I would like to order a ${product} pizza.`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
}

// PRODUCT ORDER BUTTONS
document.querySelectorAll(".order-btn").forEach(button => {
    button.addEventListener("click", () => {
        const product = button.dataset.product;
        sendWhatsAppMessage(product);
    });
});

// GENERAL WHATSAPP CONTACT BUTTON
document.querySelectorAll(".whatsapp-link").forEach(link => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        sendWhatsAppMessage("a custom order");
    });
});

// CURRENT YEAR
document.getElementById("current-year").textContent =
    new Date().getFullYear();
