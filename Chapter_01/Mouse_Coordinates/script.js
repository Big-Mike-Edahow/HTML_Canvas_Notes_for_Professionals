// script.js

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

ctx.font = "16px Arial";

canvas.addEventListener("mousemove", mouseMove);
function mouseMove(event) {
    let canvasRect = canvas.getBoundingClientRect();            // Get the canvas width/height.
    let canvasX = Math.round(event.clientX - canvasRect.left);  // Subtract canvas left from X/Y.
    let canvasY = Math.round(event.clientY - canvasRect.top);   // Make (0,0) top left of the canvas.
    ctx.clearRect(0, 0, canvas.width, canvas.height);           // Clear the canvas.
    ctx.fillText("X: " + canvasX + ", Y: " + canvasY, 10, 20);  // Write the X/Y coords.
};
