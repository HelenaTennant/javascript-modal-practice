"use strict";

const btnModalOpen = document.querySelector(".btn");
const modal = document.querySelector(".modal");
const modalClose = document.querySelectorAll(".modal__close");
const overlay = document.querySelector(".overlay");
const img = document.querySelector(".img");

const modalOpen = () => {
  modal.classList.remove("hidden");
  overlay.classList.remove("hidden");
};

function closeModal() {
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
}

btnModalOpen.addEventListener("click", modalOpen);

modalClose.forEach((val) => {
  val.addEventListener("click", () => {
    closeModal();
  });
});

overlay.addEventListener("click", () => {
  closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
  }
});

// random image

function randomImage() {
  const num = Math.trunc(Math.random() * (700 - 600 + 1) + 600);
  img.setAttribute(`src`, `https://picsum.photos/700/${num}`);
}
document
  .querySelector(".modal__btn-random")
  .addEventListener("click", randomImage);
