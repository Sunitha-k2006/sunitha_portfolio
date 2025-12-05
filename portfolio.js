// -------------------------------
// NAVBAR SHADOW ON SCROLL
// -------------------------------
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 20) {
        navbar.classList.add("nav-shadow");
    } else {
        navbar.classList.remove("nav-shadow");
    }
});

// -------------------------------
// SMOOTH SCROLL FOR NAV LINKS
// -------------------------------
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// -------------------------------
// DARK / LIGHT MODE TOGGLE
// -------------------------------
const themeToggle = document.querySelector("#theme-toggle");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        body.classList.toggle("dark-mode");

        if (body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.removeItem("theme");
        }
    });
}

// -------------------------------
// MOBILE HAMBURGER MENU
// -------------------------------
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector("nav");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        menuBtn.classList.toggle("open");
    });
}

// -------------------------------
// CONTACT FORM VALIDATION
// -------------------------------
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const message = document.querySelector("#message").value.trim();

        if (!name || !email || !message) {
            alert("Please fill out all fields.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Enter a valid email address.");
            return;
        }

        alert("Message sent successfully! I will respond soon 🙂");
        contactForm.reset();
    });
}

// -------------------------------
// SCROLL REVEAL ANIMATIONS
// -------------------------------
const revealElements = document.querySelectorAll(".section");

const revealOnScroll = () => {
    for (let el of revealElements) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add("visible");
        }
    }
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
