const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle?.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) {
    navLinks.classList.remove("active");
  }
});

const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const projectsContainer = document.querySelector(".projects-container");
const cards = Array.from(document.querySelectorAll(".project-card"));

if (projectsContainer && cards.length) {
  const getCardGap = () => {
    const style = getComputedStyle(projectsContainer);
    return parseFloat(style.gap) || 0;
  };

  const cardWidth = () => cards[0].getBoundingClientRect().width + getCardGap();

  prevButton?.addEventListener("click", () => {
    projectsContainer.scrollBy({ left: -cardWidth(), behavior: "smooth" });
  });

  nextButton?.addEventListener("click", () => {
    projectsContainer.scrollBy({ left: cardWidth(), behavior: "smooth" });
  });
}
