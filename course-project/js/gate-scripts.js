"use strict";

/* scripts used by gate.html */

let password = document.getElementById("password");
let eyeIcon = document.getElementById("eyeIcon");

eyeIcon.onclick = function() {
  if (password.type == "password") {
    password.type = "text";
    eyeIcon.src = "../images/eye_hide.png";
  } else {
    password.type = "password"
    eyeIcon.src = "../images/eye_show.png";
  }
}

window.onload = function() {
   document.forms[0].onsubmit = function() {
      if (this.checkValidity()) {
         alert("placeholder text");
         return false;
      }
   }
}
