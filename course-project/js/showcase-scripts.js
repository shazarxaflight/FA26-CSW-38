"use strict";

/* scripts used by showcase.html */

const turtle = document.getElementById("javascript");

document.addEventListener("mousemove", (event) => {
  const rect = turtle.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const deltaX = event.clientX - centerX;
  const deltaY = event.clientY - centerY;
  const radians = Math.atan2(deltaY, deltaX);
  const degrees = radians * (180 / Math.PI);
  turtle.style.transform = "rotate(${degrees}deg)";
});
