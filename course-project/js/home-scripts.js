"use strict";

/* scripts used by home.html */

const items = ["Wild", "Parsnip", "River", "Chaos", "Sagebrush", "Eclipse", "Silence", "Rain"];
let currentIndex = 1;

const character = document.getElementById("character");
const characterTitle = document.getElementById("characterTitle");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

function updateCharacter() {
  character.src = "../images/image" + currentIndex - 1 + ".png";
  characterTitle.textContent = items[currentIndex];
  prevButton.disabled = currentIndex === 1;
  nextButton.disabled = currentIndex === items.length;
}

prevButton.addEventListener("click", () => {
  if (currentIndex > 1) {
    currentIndex--;
    updateCharacter();
  }
});

nextButton.addEventListener("click", () => {
  if (currentIndex < items.length) {
    currentIndex++;
    updateCharacter();
  }
});
