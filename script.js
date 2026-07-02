// ==========================================
// Digital Graphic Design Website
// script.js
// ==========================================

// Welcome message
window.addEventListener("load", () => {
    console.log("Digital Graphic Design Website Loaded Successfully!");
});

// ==========================================
// Sticky Header Shadow on Scroll
// ==========================================
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 6px 20px rgba(0,0,0,0.25)";
    } else {
        header.style.boxShadow = "0 3px 12px rgba(0,0,0,0.15)";
    }
});

// ==========================================
// Smooth Scroll for Navigation Links
// ==========================================
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// ==========================================
// Active Navigation Link
// ==========================================
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });

});

// ==========================================
// Fade-in Animation on Scroll
// ==========================================
const revealElements = document.querySelectorAll("section div, blockquote, form");

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
        }

    });

}

revealElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "all 0.8s ease";
});

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// ==========================================
// Contact Form Validation
// ==========================================
const form = document.querySelector("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const message = document.getElementById("message");

    if (
        name.value.trim() === "" ||
        email.value.trim() === "" ||
        message.value.trim() === ""
    ) {
        alert("Please fill in all required fields.");
        return;
    }

    alert(
        "Thank you, " +
        name.value +
        "! Your message has been sent successfully."
    );

    form.reset();

});

// ==========================================
// Portfolio Image Hover Effect
// ==========================================
const portfolioImages = document.querySelectorAll("#portfolio img");

portfolioImages.forEach(image => {

    image.addEventListener("mouseover", () => {
        image.style.transform = "scale(1.08)";
        image.style.transition = "0.4s";
    });

    image.addEventListener("mouseout", () => {
        image.style.transform = "scale(1)";
    });

});

// ==========================================
// Dynamic Copyright Year
// ==========================================
const footer = document.querySelector("footer p:last-child");

if (footer) {
    footer.innerHTML = `&copy; ${new Date().getFullYear()} Digital Graphic Design. All Rights Reserved.`;
}

// ==========================================
// Back-to-Top Button
// ==========================================
const topButton = document.createElement("button");

topButton.innerHTML = "⬆";
topButton.id = "topBtn";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.bottom = "20px";
topButton.style.right = "20px";
topButton.style.padding = "12px 18px";
topButton.style.fontSize = "20px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "#0b3d91";
topButton.style.color = "#fff";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";
topButton.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ==========================================
// Typing Effect on Hero Title
// ==========================================
const heroTitle = document.querySelector("#home h2");

const text = "Digital Graphic Design";

let index = 0;

heroTitle.textContent = "";

function typeWriter() {

    if (index < text.length) {

        heroTitle.textContent += text.charAt(index);

        index++;

        setTimeout(typeWriter, 100);

    }

}

typeWriter();