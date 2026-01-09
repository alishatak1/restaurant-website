const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".menu-items");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById(tab.dataset.category).classList.add("active");
  });
});

// Smooth scrolling for navbar links
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    const headerOffset = document.querySelector('header').offsetHeight;
    const sectionPosition = targetSection.getBoundingClientRect().top;
    const offsetPosition = sectionPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  });
});

const form = document.getElementById("bookingForm");
const modal = document.getElementById("successModal");
const closeBtn = document.querySelector(".close-btn");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // stop page reload

  // optional: validate fields here

  modal.style.display = "flex";

  // auto close after 4 seconds
  setTimeout(() => {
    modal.style.display = "none";
    form.reset();
  }, 4000);
});

// manual close
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});




