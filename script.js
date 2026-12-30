const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
ctx.lineWidth = 5;
ctx.lineCap = 'round';
ctx.lineJoin = 'round';


/* DRAWING ON CANVAS WITH PEN */
let isDrawing = false;

canvas.addEventListener('mousedown', (event) => {
    isDrawing = true;
    const x = event.offsetX;
    const y = event.offsetY;

    ctx.beginPath();
    ctx.arc(x,y, (ctx.lineWidth/2), 0, 2*Math.PI);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x,y);
});

window.addEventListener('mouseup', () => {
    isDrawing = false;
});

canvas.addEventListener('mousemove', (event) => {
    const x = event.offsetX;
    const y = event.offsetY;


    if (isDrawing) {
        ctx.lineTo(x,y);
        ctx.stroke();

    }
})

/* TOOL BAR SELECTION */
let currentTool = 'pen';

const penButton = document.getElementById('pen');
const fillButton = document.getElementById('fill');
const eraserButton = document.getElementById('eraser');


penButton.addEventListener('click', () => {
    currentTool = 'pen';
    ctx.globalCompositeOperation = 'source-over';
    ctx.lineWidth = Number(brushSize.value);
    
});

fillButton.addEventListener('click', () => {
    currentTool = 'fill';
});

eraserButton.addEventListener('click', () => {
    currentTool = 'eraser';
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = Number(brushSize.value);

});

/* COLOR PICKER AND BRUSH SIZE */
const color = document.getElementById('color-select');
const brushSize = document.getElementById('brush-size');

color.addEventListener('input', () => {
    ctx.strokeStyle = color.value;
    ctx.fillStyle = color.value;
});

brushSize.addEventListener('input', () => {
    ctx.lineWidth = Number(brushSize.value); 
    
});


