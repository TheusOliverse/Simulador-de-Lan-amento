const canvas = document.getElementById('trajectoryCanvas');
const ctx = canvas.getContext('2d');
const simulateButton = document.getElementById('simulateButton');

const CANVAS_WIDTH = 700;
const CANVAS_HEIGHT = 400;
canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;

const SCALE = 10; 

let animationId = null;
let startTime = 0;
let isSimulating = false;
function toRadians(angle) {
    return angle * (Math.PI / 180);
}
function drawGrid() {
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, CANVAS_HEIGHT);
    ctx.lineTo(CANVAS_WIDTH, CANVAS_HEIGHT);
    ctx.stroke();
    ctx.fillStyle = 'blue';
    ctx.beginPath();
    ctx.arc(0, CANVAS_HEIGHT, 5, 0, Math.PI * 2);
    ctx.fill();
}
function drawTrajectory(v0, thetaRad, g, maxHeight) {
    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 1;
    ctx.beginPath();
    const t_max = (2 * v0 * Math.sin(thetaRad)) / g;
    for (let t = 0; t <= t_max; t += 0.05) {
        const x_m = v0 * Math.cos(thetaRad) * t;
        const y_m = (v0 * Math.sin(thetaRad) * t) - (0.5 * g * t * t);
        const x_p = x_m * SCALE;
        const y_p = CANVAS_HEIGHT - (y_m * SCALE);

        if (t === 0) {
            ctx.moveTo(x_p, y_p);
        } else {
            ctx.lineTo(x_p, y_p);
        }
    }
    ctx.stroke();
}

function animate() {
    if (!isSimulating) return;
    const v0 = parseFloat(document.getElementById('initialVelocity').value);
    const angle = parseFloat(document.getElementById('angle').value);
    const g = parseFloat(document.getElementById('gravity').value);
    const thetaRad = toRadians(angle);
    const currentTime = (Date.now() - startTime) / 1000;
    const t_max = (2 * v0 * Math.sin(thetaRad)) / g;
    drawGrid();
    drawTrajectory(v0, thetaRad, g);
    if (currentTime >= t_max || currentTime < 0) {
        isSimulating = false;
        startTime = 0;
        simulateButton.textContent = "Lançar";
        cancelAnimationFrame(animationId);
        return;
    }
    const x_m = v0 * Math.cos(thetaRad) * currentTime;
    const y_m = (v0 * Math.sin(thetaRad) * currentTime) - (0.5 * g * currentTime * currentTime);
    const x_p = x_m * SCALE;
    const y_p = CANVAS_HEIGHT - (y_m * SCALE);
    ctx.fillStyle = 'red';
    ctx.beginPath();
    ctx.arc(x_p, y_p, 5, 0, Math.PI * 2);
    ctx.fill();
    animationId = requestAnimationFrame(animate);
}

function startSimulation() {
    if (animationId) {
        cancelAnimationFrame(animationId);
    }
    isSimulating = true;
    startTime = Date.now();
    simulateButton.textContent = "Em Simulação...";
    animate();
}
simulateButton.addEventListener('click', startSimulation);
window.onload = drawGrid;