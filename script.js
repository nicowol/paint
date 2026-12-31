const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
ctx.lineWidth = 5;
ctx.lineCap = 'round';
ctx.lineJoin = 'round';

/* DRAWING ON CANVAS WITH PEN */
let isDrawing = false;

canvas.addEventListener('mousedown', (event) => {
    const x = event.offsetX;
    const y = event.offsetY;

    if (currentTool === 'fill') {
        floodFill(x,y, color)
        return
    }

    isDrawing = true;

    ctx.beginPath();
    ctx.arc(x,y, (ctx.lineWidth/2), 0, 2*Math.PI);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x,y);

    ctx.strokeStyle = color.value;
    ctx.fillStyle = color.value;
    ctx.lineWidth = Number(brushSize.value); 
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

/* FLOOD FILL */
function floodFill(x, y, color) {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const targetColor = getPixelColor(imageData, x, y)
    const newColor = hexToRGBA(color.value)

    if (sameColor(targetColor, newColor)){
        return
    }

    const queue = [];
    queue.push([x,y]);

    while (queue.length > 0) {
        const [currX, currY] = queue.shift();

        if (currX < canvas.width && currX >= 0 && currY < canvas.height && currY >= 0){
            if (sameColor(targetColor, getPixelColor(imageData, currX, currY))){
                //color that square to selected color
                setPixelColor(imageData, currX, currY, newColor)

                queue.push([currX + 1, currY]);
                queue.push([currX - 1, currY]);
                queue.push([currX, currY + 1]);
                queue.push([currX, currY - 1]);
            }    
        }
             
    }   
    
    ctx.putImageData(imageData,0,0)
}

function getPixelColor(imageData, x, y) {
    const index = (y * canvas.width + x) * 4;

    const pixelColor = [
        imageData.data[index],
        imageData.data[index + 1],
        imageData.data[index + 2],
        imageData.data[index + 3]
    ];
    
    return pixelColor
}

function sameColor(color1, color2){
    for (let i=0; i < color1.length; i++){
        if (color1[i] !== color2[i]) {
            return false
        }
    }
    return true
}

function setPixelColor(imageData, x, y, newColor) {
    const index = (y * canvas.width + x) * 4;

    imageData.data[index] = newColor[0]
    imageData.data[index + 1] = newColor[1]
    imageData.data[index + 2] = newColor[2]
    imageData.data[index + 3] = newColor[3]
}

function hexToRGBA(hex) {
    const red = parseInt(hex.slice(1, 3), 16);
    const green = parseInt(hex.slice(3, 5), 16);
    const blue = parseInt(hex.slice(5, 7), 16);

    return [red, green, blue, 255]
}
