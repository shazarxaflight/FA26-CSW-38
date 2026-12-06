"use strict";

/* scripts used by gate.html */

let password = document.getElementById("password");
let eyeIcon = document.getElementById("eyeIcon");

eyeIcon.onclick = function() {
  if (password.type == "password") {
    password.type = "text";
    password.style.background = "url(../images/eye_hide.png) right / contain no-repeat";
  } else {
    password.type = "password"
    password.style.background = "url(../images/eye_show.png) right / contain no-repeat";
  }
}
