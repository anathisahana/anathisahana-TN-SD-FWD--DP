// Toggle mobile menu

const menu Toggle = document.getElem entById("menu-toggle"); const navLinks = document.getElementById("nav-links");

menu Toggle.addEventListener("click", () => { }); navLinks.classList.toggle("show");

// Simple contact form validation

const contactForm = document.getEle

mentById("contact-form");

const formStatus = document.getEleme ntById("form-status");

contactForm.addEventLi

stener("submit", (e) => { e.preventDefault();

const name = document.getElementB