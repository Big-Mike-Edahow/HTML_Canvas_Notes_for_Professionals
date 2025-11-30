// script.js

window.onload = (function () {
    // Create and append container element.
    const container = document.createElement("section");
    container.classList.add("container");
    document.body.appendChild(container);

    // Create and append h1 element.
    const headlineH1 = document.createElement("h1");
    headlineH1.id = "headline-h1"
    headlineH1.textContent = "Creating HTML Elements Using JavaScript! ✨";
    container.append(headlineH1);

    // Create and append line break element
    const lineBreak = document.createElement("br");
    container.append(lineBreak);

    // Create and append canvas element.
    const canvas = document.createElement("canvas");
    canvas.id = "canvas"
    container.append(canvas);

    // Get the 2d context of the canvas.
    const ctx = canvas.getContext("2d");

    // Set the canvas width and height.
    canvas.width = 400;
    canvas.height = 300;

    // Center the text on the canvas.
    let X = canvas.width / 2;
    let Y = canvas.height / 2;

    // Write Hello World!
    ctx.font = "42px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "black";
    ctx.fillText("Hello World! 🌎", X, Y);
});
