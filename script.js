const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const header = document.getElementById("header");
const backToTop = document.getElementById("backToTop");
const contactForm = document.querySelector(".contact-form");

// Mobile menu open/close
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");

    const icon = menuBtn.querySelector("i");

    if (mobileMenu.classList.contains("hidden")) {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    } else {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    }
  });
}

// Close mobile menu after clicking a link
const mobileLinks = document.querySelectorAll(".mobile-link");

mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (mobileMenu) {
      mobileMenu.classList.add("hidden");
    }

    const icon = menuBtn.querySelector("i");

    if (icon) {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  });
});

// Header shadow + back to top button
window.addEventListener("scroll", () => {
  if (header) {
    if (window.scrollY > 80) {
      header.classList.add("shadow-2xl");
    } else {
      header.classList.remove("shadow-2xl");
    }
  }

  if (backToTop) {
    if (window.scrollY > 500) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  }
});

// Back to top smooth scroll
if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// Scroll reveal animation
const revealElements = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
  revealElements.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 120;

    if (elementTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Counter animation kwenye hero stats
const counters = document.querySelectorAll(".counter");
let counterStarted = false;

const startCounters = () => {
  if (counterStarted) return;

  counters.forEach((counter) => {
    const target = Number(counter.getAttribute("data-target"));
    let count = 0;
    const increment = Math.max(1, Math.ceil(target / 80));

    const updateCounter = () => {
      count += increment;

      if (count > target) {
        count = target;
      }

      if (target === 24) {
        counter.innerText = count + "/7";
      } else {
        counter.innerText = count + "+";
      }

      if (count < target) {
        requestAnimationFrame(updateCounter);
      }
    };

    updateCounter();
  });

  counterStarted = true;
};

window.addEventListener("scroll", () => {
  const firstCounter = document.querySelector(".counter");

  if (!firstCounter) return;

  const position = firstCounter.getBoundingClientRect().top;

  if (position < window.innerHeight - 100) {
    startCounters();
  }
});

window.addEventListener("load", () => {
  const firstCounter = document.querySelector(".counter");

  if (!firstCounter) return;

  const position = firstCounter.getBoundingClientRect().top;

  if (position < window.innerHeight - 100) {
    startCounters();
  }
});

// WhatsApp order form
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = contactForm.querySelector('input[placeholder="Jina lako"]').value.trim();
    const phone = contactForm.querySelector('input[placeholder="Namba ya simu"]').value.trim();
    const location = contactForm.querySelector('input[placeholder="Eneo la ujenzi"]').value.trim();
    const need = contactForm.querySelector("select").value;
    const message = contactForm.querySelector("textarea").value.trim();

    const whatsappNumber = "255716992077";

    const whatsappMessage = `Habari Tofali Hub,

Naitwa: ${name}
Namba yangu: ${phone}
Eneo la ujenzi: ${location || "Sijaandika"}
Nahitaji: ${need}

Ujumbe:
${message || "Ningependa kupata maelezo zaidi kuhusu bidhaa zenu."}`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    window.location.href = whatsappUrl;
  });
}