"use strict";

/* scripts used by showcase.html */

document.addEventListener("mousemove", (event) => {
  const turtle = document.getElementById("javascript");
  turtle.style.width = "50%";
  const rect = turtle.getBoundingClientRect();
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  const deltaX = event.clientX - centerX;
  const deltaY = event.clientY - centerY;
  const radians = Math.atan2(deltaY, deltaX);
  const degrees = radians * (180 / Math.PI) + 90;
  turtle.style.transform = "rotate(" + degrees + "deg)";
});
