const DT = 0.01;          // fixed physics step (seconds)
const MASS = 1;           // kg
const G = 9.81;           // m/s^2
const DRAG = 0.3;         // air resistance
const MAX_THRUST = 20;    // newtons

const $ = id => document.getElementById(id);
const ctx = $("view").getContext("2d");
let y, v, integral, thrust, history, time;

function reset() {
  y = 0; v = 0; integral = 0; thrust = 0; history = []; time = 0;
}

function step() {
  const target = +$("target").value;
  const kp = +$("kp").value, ki = +$("ki").value, kd = +$("kd").value;

  const error = target - y;
  // D uses velocity, so moving the target does not cause a sudden kick
  const raw = kp * error + ki * integral - kd * v;
  thrust = Math.min(MAX_THRUST, Math.max(0, raw));

  // Anti-windup: stop adding error while the motor is at its limit
  const stuckHigh = raw > MAX_THRUST && error > 0;
  const stuckLow = raw < 0 && error < 0;
  if (!stuckHigh && !stuckLow) integral += error * DT;

  const acceleration = (thrust - DRAG * v) / MASS - G;
  v += acceleration * DT;
  y += v * DT;
  if (y < 0) { y = 0; v = 0; }   // ground

  time += DT;
}

function draw() {
  const target = +$("target").value;
  const toY = h => 290 - h * 14;
  ctx.clearRect(0, 0, 640, 300);

  ctx.strokeStyle = "#d33";      // target line
  ctx.beginPath(); ctx.moveTo(0, toY(target)); ctx.lineTo(640, toY(target)); ctx.stroke();

  ctx.strokeStyle = "#27c";      // height over time
  ctx.beginPath();
  history.forEach((h, i) => ctx.lineTo(i, toY(h)));
  ctx.stroke();

  ctx.fillStyle = "#17212b";     // drone
  const x = Math.max(history.length - 1, 0);
  ctx.fillRect(x - 12, toY(y) - 3, 24, 6);

  $("info").textContent =
    `Time ${time.toFixed(1)} s, height ${y.toFixed(2)} m, thrust ${thrust.toFixed(1)} N`;
}

let last = null, stored = 0;
function loop(now) {
  if (last !== null) stored += Math.min((now - last) / 1000, 0.1);
  last = now;
  while (stored >= DT) {
    step();
    stored -= DT;
    if (Math.round(time / DT) % 3 === 0) {
      history.push(y);
      if (history.length > 620) history.shift();
    }
  }
  draw();
  requestAnimationFrame(loop);
}

$("gust").onclick = () => { v -= 5; };
$("reset").onclick = reset;
reset();
requestAnimationFrame(loop);
