// === TOGGLE BETWEEN MODES ===
const certBtn = document.getElementById("certBtn");
const socialBtn = document.getElementById("socialBtn");
const certificates = document.getElementById("certificates");
const social = document.getElementById("social");

certBtn.addEventListener("click", () => {
  certBtn.classList.add("active");
  socialBtn.classList.remove("active");
  certificates.classList.add("active");
  social.classList.remove("active");
});

socialBtn.addEventListener("click", () => {
  socialBtn.classList.add("active");
  certBtn.classList.remove("active");
  social.classList.add("active");
  certificates.classList.remove("active");
});

// === FADE-IN ON SCROLL ===
const fadeElements = document.querySelectorAll(".fade-in");

const fadeInOnScroll = () => {
  fadeElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
};

window.addEventListener("scroll", fadeInOnScroll);
window.addEventListener("load", fadeInOnScroll);

function openModal(imgElement) {
  const modal = document.getElementById("imgModal");
  const modalImg = document.getElementById("modalImg");
  modal.style.display = "flex";
  modalImg.src = imgElement.src;
}

function closeModal() {
  document.getElementById("imgModal").style.display = "none";
}
