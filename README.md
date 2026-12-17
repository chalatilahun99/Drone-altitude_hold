# Drone-altitude_hold
Drone altitude hold system implementing sensor fusion and PID control to maintain stable target height and smooth vertical flight performance.
# Drone Altitude Hold — Interactive PID Simulator

An interactive web-based simulator that demonstrates how a **PID (Proportional-Integral-Derivative) controller** maintains a drone at a target altitude. Adjust the target height and tune the P, I, and D gains in real time to observe how the drone responds.

## Live Demo
**[Launch the Drone Altitude Hold Simulator](https://chalatilahun99.github.io/Drone-altitude_hold/)**

## Features
* **Real-Time PID Control:** Adjust **P**, **I**, and **D** sliders on the fly to observe overshoot, oscillation, and settling behavior.
* **Target Height Control:** Change the desired altitude (red horizontal line) and watch the drone stabilize.
* **Live Telemetry & Graph:** Displays elapsed time, current height (m), thrust output (N), and a real-time height-vs-time plot (blue curve).
* **Zero Dependencies:** Built with pure HTML, CSS, and JavaScript — runs directly in any modern browser.

## Files
* `index.html` — App layout and controls
* `style.css` — Styling and layout
* `script.js` — PID control loop, physics simulation, and live graph rendering

## How to Run Locally
1. Clone or download this repository:
   ```bash
   git clone [https://github.com/chalatilahun99/Drone-altitude_hold.git](https://github.com/chalatilahun99/Drone-altitude_hold.git)
