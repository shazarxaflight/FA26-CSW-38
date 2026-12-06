"use strict";

/* scripts used by gate.html */

let password = document.getElementById("password");

password.onclick = function() {
  if (password.type == "password") {
    password.type = "text";
    password.styles.background = "url(../images/eye_hide.png) right / contain no-repeat";
  } else {
    password.type = "password"
    password.styles.background = "url(../images/eye_show.png) right / contain no-repeat";
  }
}
