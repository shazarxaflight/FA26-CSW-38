"use strict";

/* scripts used by home.html */

const items = ["Wild", "Parsnip", "River", "Chaos", "Sagebrush", "Eclipse", "Silence", "Rain"];
let currentIndex = 1;

const character = document.getElementById("character");
const characterTitle = document.getElementById("characterTitle");
const prevButton = document.getElementById("prevButton");
const randomButton = document.getElementById("randomButton");
const nextButton = document.getElementById("nextButton");

prevButton.addEventListener("click", () => {
  if (currentIndex - 1 > 0) {
    currentIndex--;
    updateCharacter();
  }
});

randomButton.addEventListener("click", () => {
  currentIndex == randNumber(0, items.length);
  updateCharacter();
});

nextButton.addEventListener("click", () => {
  if (currentIndex < items.length) {
    currentIndex++;
    updateCharacter();
  }
});

function updateCharacter() {
  character.src = "../images/image" + currentIndex + ".png";
  characterTitle.textContent = items[currentIndex - 1];
  prevButton.disabled = currentIndex - 1 === 0;
  nextButton.disabled = currentIndex === items.length;
}

function randNumber(min, max) {
   return Math.floor(min + (max-min+1)*Math.random());
}
