// script.js

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let oX = canvas.width / 2;
let oY = canvas.height / 2;

ctx.font = "42px serif";
ctx.textAlign = "center";
ctx.textBaseline = "middle";
ctx.fillStyle = "black";
ctx.fillText("Hello World", oX, oY);

const rotateButton = document.getElementById("rotate-ctx");
rotateButton.addEventListener("click", rotateCTX);
// Convert degrees to radians with radians = (Math.PI/180)*degrees.
function rotateCTX() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.translate(oX, oY);
    ctx.rotate((Math.PI / 180) * 15);
    ctx.fillText("Hello World", 0, 0);
    ctx.translate(-oX, -oY);
};
