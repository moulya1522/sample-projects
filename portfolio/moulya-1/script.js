
/* =========================
   LOADER
========================= */

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    setTimeout(function () {
        loader.classList.add("hide");
    }, 700);

});


/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("open");
    document.body.classList.toggle("menu-open");

});


/* Close mobile menu when clicking a link */

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("open");
        document.body.classList.remove("menu-open");

    });

});


/* =========================
   PROJECT FILTERS
========================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        /* Remove active class from all buttons */

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        /* Activate clicked button */

        button.classList.add("active");

        const filter = button.dataset.filter;

        projectCards.forEach(function (card) {

            const category = card.dataset.category;

            if (filter === "all" || category === filter) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


/* =========================
   SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll(
    ".section-heading, .about-grid, .skill-card, .interest-item, .project-card, .timeline-item, .contact-inner"
);

revealElements.forEach(function (element) {
    element.classList.add("reveal");
});


const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


revealElements.forEach(function (element) {
    observer.observe(element);
});


/* =========================
   NAVBAR SCROLL EFFECT
========================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(16,16,16,0.94)";
        navbar.style.backdropFilter = "blur(15px)";

    } else {

        navbar.style.background = "transparent";
        navbar.style.backdropFilter = "none";

    }

});


/* =========================
   CLOSE MENU ON RESIZE
========================= */

window.addEventListener("resize", function () {

    if (window.innerWidth > 700) {

        navLinks.classList.remove("open");
        document.body.classList.remove("menu-open");

    }

});


/* =========================
   SMOOTH SCROLL
========================= */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        if (targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});
