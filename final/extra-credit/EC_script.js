"use strict";

showClock();
setInterval(showClock, 1000);

function showClock() {
  let thisDay = new Date();
  let localTime = thisDay.toLocaleTimeString();
  document.getElementById("clock").innerHTML = localTime;
}
