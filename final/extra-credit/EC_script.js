"use strict";

/* clock */
showClock();
setInterval(showClock, 1000);

function showClock() {
  let thisDay = new Date();
  let localTime = thisDay.toLocaleTimeString();
  document.getElementById("clock").innerHTML = localTime;
}

/* ball */
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById("ball");
  const ctx = canvas.getContext("2d");
  
  function resizeCanvas() {
    const { clientWidth, clientHeight } = canvas;
    if (canvas.width !== clientWidth || canvas.height !== clientHeight) {
      canvas.width = clientWidth;
      canvas.height = clientHeight;
    }
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  let ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 2,
    dx: 3,
    dy: 2
  };

  let currentAnimationId = null;
  initAnimation();
  
  function initAnimation() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    animationLoop();
  }
  
  function animationLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#00ff00";
    ctx.fill();
    ctx.closePath();
    ball.x += ball.dx;
    ball.y += ball.dy;
    if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
      ball.dx *= -1;
    }
    if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) {
      ball.dy *= -1;
    }
    currentAnimationId = requestAnimationFrame(animationLoop);
  }
});
