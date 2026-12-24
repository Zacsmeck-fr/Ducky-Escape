import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
import { addDuck } from './duck.js';

window.THREE = THREE;

window.addEventListener('resize', () => {
    window.WIDTH  = window.innerWidth;
    window.HEIGHT = window.innerHeight;
    camera.aspect = WIDTH / HEIGHT;
    camera.updateProjectionMatrix();
    renderer.setSize(WIDTH, HEIGHT);
});

window.showOnScreen = function(message, duration, letterDelay) {
    const log = document.getElementById('debugLog');
    log.textContent = "";

    const letters = message.split("");
    letters.forEach((char, i) => {
        setTimeout(() => {
            const span = document.createElement('span');
            span.className = 'letter';
            span.textContent = char === " " ? "\u00A0" : char;
            log.appendChild(span);

            requestAnimationFrame(() => {
                span.classList.add('show');
            });
        }, i * letterDelay);
    });

    setTimeout(() => {
        stopOnScreen();
    }, duration);
}

window.stopOnScreen = function() {
    const log = document.getElementById('debugLog');
    log.textContent = "";
}

window.updateSprintBar = function() {
    const fill = document.getElementById('sprintBarFill');
    const percent = Math.max(0, Math.min(100, (sprintbar / 250) * 100));
    fill.style.width = percent + "%";
}

init();
animate();

function init() {
    window.scene       = new THREE.Scene();
    window.camera      = new THREE.PerspectiveCamera(75, window.WIDTH / window.HEIGHT, 0.01, 1000);
    window.yawObject   = new THREE.Object3D();
    window.pitchObject = new THREE.Object3D();

    window.pitchObject.add(window.camera);
    window.yawObject.add(window.pitchObject);
    window.scene.add(window.yawObject);
    window.yawObject.position.set(0, -8, 5);

    const canvas = document.getElementById("canvas");
    window.renderer = new THREE.WebGLRenderer({ canvas: canvas });
    window.renderer.setSize(window.WIDTH, window.HEIGHT);

    // Light

    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);

    // lamp in the lower room
    const lowerLamp = new THREE.PointLight(0xffd9a0, 40, 14);   // colour, strength, reach
    lowerLamp.position.set(0, -5.5, 4);
    scene.add(lowerLamp);

    // lamp in the upper room
    const upperLamp = new THREE.PointLight(0xffd9a0, 40, 14);
    upperLamp.position.set(0, 1, 4);
    scene.add(upperLamp);

    canvas.addEventListener('click', () => {
        canvas.requestPointerLock();
    });

    document.addEventListener('mousemove', onMouseMove);

    loadAssets();
    addDuck(scene).catch((err) => console.error("Duck failed to load:", err));
}

function onMouseMove(e) {
    if (document.pointerLockElement !== document.getElementById("canvas")) return;

    yawObject.rotation.y -= e.movementX * lookSpeed;
    pitchObject.rotation.x -= e.movementY * lookSpeed;

    pitchObject.rotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, pitchObject.rotation.x));

    if (testVar) {
        testVar = false;
        setTimeout(() => {
            showOnScreen("Why am I here", 1500, 50);
        }, 2000);
    }
}

function animate() {
    requestAnimationFrame(animate);

    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(yawObject.quaternion);
    const right   = new THREE.Vector3(1, 0, 0).applyQuaternion(yawObject.quaternion);

    const currentSpeed = keys['shift'] && sprintbar > 0 ? speed * 1.75 : speed;

    if (keys.arrowup    || keys.w) yawObject.position.addScaledVector(forward, 1.25 * currentSpeed);
    if (keys.arrowdown  || keys.s) yawObject.position.addScaledVector(forward, 1.25 * -currentSpeed);
    if (keys.arrowleft  || keys.a) yawObject.position.addScaledVector(right, 1.25 * -currentSpeed);
    if (keys.arrowright || keys.d) yawObject.position.addScaledVector(right, 1.25 * currentSpeed);

    if (keys['shift'] && sprintbar > 0) {
        updateSprintBar();
        sprintbar -= 1;

        if (sprintbar < 0 && testVar2) {
            sprintbar = -150;
            showOnScreen("Out of Sprint!", 3000, 100);
            testVar2 = false;

            setTimeout(() => {
                testVar2 = true;
            }, 210);
        }
    } else {
        updateSprintBar();
        sprintbar += 0.5;

        if (sprintbar > 250) sprintbar = 250;
    }

    if (keys[' '] && velocityY === 0) velocityY = 0.145;

    velocityY += gravity;
    yawObject.position.y += velocityY;

    checkCollision();

    renderer.render(scene, camera);
}

console.log("Test3");
console.log("test 4");
console.log("Test 6");
console.log("Test 8");
