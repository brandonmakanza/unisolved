// Unisolved Global Routing Engine
document.addEventListener("DOMContentLoaded", () => {
  // Identify current filename
  const path = window.location.pathname;
  const page = path.split("/").pop() || "index.html";

  // Strip all active classes
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.classList.remove("active");
  });

  // Assign active state based on current page
  if (page === "index.html" || page === "") {
    setActiveLink("link-home");
  } else if (page === "youtube-hub.html") {
    setActiveLink("link-hub");
  } else if (page === "stationery.html") {
    setActiveLink("link-store");
  } else if (page === "templates.html") {
    setActiveLink("link-templates");
  } else if (page === "library.html") {
    setActiveLink("link-library");
  } else if (page === "lounge.html") {
    setActiveLink("link-lounge");
  }
});

function setActiveLink(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("active");
}

// Monetized Slideshow Step Function
function stepSlideshow(containerId) {
  const slideshowDeck = document.getElementById(containerId);
  if (!slideshowDeck) return;
  
  const slides = slideshowDeck.querySelectorAll('.slide-frame');
  const dots = slideshowDeck.querySelectorAll('.slide-dot');
  let currentActiveIndex = 0;

  slides.forEach((slide, idx) => {
    if (slide.classList.contains('active-slide')) {
      currentActiveIndex = idx;
    }
  });

  slides[currentActiveIndex].classList.remove('active-slide');
  dots[currentActiveIndex].classList.remove('active-dot');

  let nextIndex = (currentActiveIndex + 1) % slides.length;

  slides[nextIndex].classList.add('active-slide');
  dots[nextIndex].classList.add('active-dot');
}