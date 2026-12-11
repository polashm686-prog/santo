/* =========================================================
   THEME TOGGLE (DARK / LIGHT)
========================================================= */

const htmlElement = document.documentElement;
const themeToggleBtn = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light" || savedTheme === "dark") {
    htmlElement.setAttribute("data-theme", savedTheme);
}

themeToggleBtn.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    htmlElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
});


/* =========================================================
   MOBILE NAVIGATION MENU
========================================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinksContainer = document.getElementById("nav-links");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinksContainer.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navLinksContainer.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


/* =========================================================
   SCROLL PROGRESS BAR & ACTIVE NAV HIGHLIGHT
========================================================= */

const scrollProgress = document.getElementById("scroll-progress");
const sections = document.querySelectorAll("main section[id]");

function updateScrollUI() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${progress}%`;

    let currentId = "home";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 130;
        if (scrollTop >= sectionTop) {
            currentId = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentId}`) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();


/* =========================================================
   SCROLL REVEAL ANIMATION
========================================================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12 }
);

revealElements.forEach((el) => revealObserver.observe(el));


/* =========================================================
   PROJECT DETAILS MODAL
========================================================= */

const projectModal = document.getElementById("project-modal");
const modalCloseBtn = document.getElementById("modal-close");
const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");
const modalDescription = document.getElementById("modal-description");
const modalStack = document.getElementById("modal-stack");
const detailButtons = document.querySelectorAll(".project-detail-btn");

function openProjectModal(button) {
    modalTitle.textContent = button.dataset.title;
    modalCategory.textContent = button.dataset.category;
    modalDescription.textContent = button.dataset.description;
    modalStack.textContent = button.dataset.stack;
    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
}

function closeProjectModal() {
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
}

detailButtons.forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn));
});

modalCloseBtn.addEventListener("click", closeProjectModal);

projectModal.addEventListener("click", (event) => {
    if (event.target === projectModal) {
        closeProjectModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && projectModal.classList.contains("open")) {
        closeProjectModal();
    }
});


/* =========================================================
   COPY TO CLIPBOARD (PHONE & EMAIL)
========================================================= */

const copyButtons = document.querySelectorAll(".copy-btn[data-copy]");

copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
        const value = btn.dataset.copy;
        try {
            await navigator.clipboard.writeText(value);
            btn.textContent = "Copied!";
            setTimeout(() => {
                btn.textContent = "Copy";
            }, 2000);
        } catch {
            btn.textContent = "Failed";
        }
    });
});


/* =========================================================
   CONTACT FORM (FORMSUBMIT AJAX)
========================================================= */

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitBtn = document.getElementById("submit-btn");

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    formStatus.textContent = "";
    formStatus.className = "";

    try {
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: formData,
            headers: {
                Accept: "application/json"
            }
        });

        if (response.ok) {
            formStatus.textContent = "Thank you! Your message has been sent successfully.";
            formStatus.classList.add("success");
            contactForm.reset();
        } else {
            formStatus.textContent = "Something went wrong. Please try again later.";
            formStatus.classList.add("error");
        }
    } catch {
        formStatus.textContent = "Network error. Please check your connection and try again.";
        formStatus.classList.add("error");
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
    }
});


/* =========================================================
   DYNAMIC FOOTER YEAR
========================================================= */

const yearSpan = document.getElementById("current-year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}
