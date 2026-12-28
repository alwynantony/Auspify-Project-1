
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Toggle the mobile navigation menu
menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close the mobile menu after clicking a link
navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.textContent = "☰";
    });
});

// Automatically update the copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();

const openContact = document.getElementById("openContact");
const closeContact = document.getElementById("closeContact");
const contactModal = document.getElementById("contactModal");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

function showContactForm() {
    contactModal.hidden = false;
    document.body.classList.add("modal-open");
    document.getElementById("name").focus();
}

function hideContactForm() {
    contactModal.hidden = true;
    document.body.classList.remove("modal-open");
    openContact.focus();
}

// Open the popup
openContact.addEventListener("click", showContactForm);

// Close using the X button
closeContact.addEventListener("click", hideContactForm);

// Close when clicking outside the form
contactModal.addEventListener("click", (event) => {
    if (event.target === contactModal) {
        hideContactForm();
    }
});

// Close using the Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !contactModal.hidden) {
        hideContactForm();
    }
});

// Validate form submission
contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name.length < 2 || message.length < 10) {
        formStatus.textContent =
            "Please check your name and message.";
        return;
    }

    formStatus.textContent =
        `Thank you, ${name}! Your form has been validated.`;

    contactForm.reset();
});
