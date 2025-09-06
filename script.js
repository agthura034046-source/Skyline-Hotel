// ===== BURGER MENU =====
const burger = document.getElementById("burger");
const navMenu = document.getElementById("nav-menu");

burger.addEventListener("click", () => {
  navMenu.classList.toggle("show");
  burger.classList.toggle("toggle");
});

// ===== FADE-IN SECTIONS ON SCROLL =====
const fadeInSections = () => {
  const contents = document.querySelectorAll(".content");
  contents.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      section.classList.add("show");
    }
  });
};

window.addEventListener("scroll", () => {
  fadeInSections();

  // Shrink header on scroll
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// ===== SMOOTH PAGE TRANSITION =====
const pageLinks = document.querySelectorAll("a[href$='.html']");
pageLinks.forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const url = this.getAttribute("href");
    document.body.style.transition = "opacity 0.4s ease";
    document.body.style.opacity = 0;
    setTimeout(() => { window.location.href = url; }, 400);
  });
});

// ===== FADE-IN ON PAGE LOAD =====
window.addEventListener("DOMContentLoaded", () => {
  document.body.style.opacity = 1;
  fadeInSections(); // Ensure visible sections on load
});

// ===== BOOKING FORM POPUP =====
const bookingForm = document.getElementById("bookingForm");
const popup = document.getElementById("popup");
const popupMessage = document.getElementById("popupMessage");

// Check if booking form exists
if (bookingForm && popup && popupMessage) {
  bookingForm.addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value;
    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;
    const room = document.getElementById("room").value;

    popupMessage.innerHTML = `
      Thank you, <strong>${name}</strong>!<br>
      Your booking for a <strong>${room}</strong> from <strong>${checkin}</strong> to <strong>${checkout}</strong> has been confirmed.
      <br><br>You will be redirected to the home page shortly.
    `;

    popup.style.display = "flex";

    // Redirect to home page after 3 seconds
    setTimeout(() => {
      window.location.href = "index.html";
    }, 3000);
  });

  // Optional: close popup by clicking outside
  popup.addEventListener("click", (e) => {
    if(e.target === popup){
      window.location.href = "index.html";
    }
  });
}
