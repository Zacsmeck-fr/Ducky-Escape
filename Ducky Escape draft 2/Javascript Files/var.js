window.gravity = -0.005;
window.testVar = true;
window.WIDTH  = window.innerWidth;
window.HEIGHT = window.innerHeight;

window.speed     = 0.05;
window.velocityY = 0;
window.keys      = {};

window.lookSpeed = 0.002; // sensitivity
 
window.sprintbar = 250;
window.testVar2 = true;

window.addEventListener('keydown', (e) => { keys[e.key.toLowerCase()] = true; });
window.addEventListener('keyup',   (e) => { keys[e.key.toLowerCase()] = false; });