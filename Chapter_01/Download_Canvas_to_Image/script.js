// script.js

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

var oX = canvas.width / 2;
var oY = canvas.height / 2;

ctx.font = "42px serif";
ctx.textAlign = "center";
ctx.textBaseline = "middle";
ctx.fillStyle = "#800";
ctx.fillRect(oX / 2, oY / 2, oX, oY);

const downloadButton = document.getElementById("download-button");
downloadButton.addEventListener("click", downloadImage);
function downloadImage() {
    const imageDataURL = canvas.toDataURL('image/png'); // Convert canvas to base64-encoded data URL. 
    const downloadLink = document.createElement('a');   // Create new anchor element.
    downloadLink.href = imageDataURL;                   // Set the href attribute of anchor tag.
    downloadLink.download = 'myCanvasDrawing.png';      // Set download attribute to desired filename.
    downloadLink.click();                               // Simulate a click on the downloadLink element.
    downloadLink.remove();                              // Clean up the temporary link
};
