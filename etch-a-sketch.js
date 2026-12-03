// 1.DOM ELEMENT REFERENCES
const grid = document.querySelector('.grid');
const color_picker = document.querySelector('#color-select');
const range_picker = document.querySelector('#range-select');
const range_number = document.querySelector('.range-display')
const color_btn = document.querySelector('.color-mode');
const rainbow_btn = document.querySelector('.rainbow-mode');
const clear_btn = document.querySelector('.clear-btn');
const save_btn = document.querySelector('.save-btn');

// 2.INITIAL STATE

// default selection of black color & color-mode option
color_btn.classList.add("on-click");

let default_color = color_picker.value;
let number = +range_picker.value;

// Track the drawing state and the last visited cell
let mouseDown = false;
let lastBlock = null;

// 3.GRID GENERATION
function updateGrid(gridSize) {

    //Reset the grid to blank canvas to set it up again
    grid.textContent = '';

    for (let row = 0; row < gridSize; row++) {
        let rows = document.createElement('div');
        rows.classList.add('row');
        for (let col = 0; col < gridSize; col++) {

            let block = document.createElement('div');
            block.classList.add('col');
            rows.appendChild(block)
        }
        grid.appendChild(rows);
    }
}

// 4.DRAWING LOGIC
function paintBlock(block) {
    // Paint only valid grid cells
    if (block && block.classList.contains('col')) {

        let color = null;

        // Determine the color based on the selected drawing mode
        if (color_btn.classList.contains("on-click")) {
            color = default_color;
        }
        else {
            color = `rgb(${random(255)},${random(255)},${random(255)})`;
        }

        block.style.backgroundColor = color;
        // Match cell borders to the filled color
        block.style.borderRight = `1px solid ${color}`;
        block.style.borderBottom = `1px solid ${color}`;
    }
}
// Generate a random integer between 0 and num(inclusive)
function random(num) {
    return Math.floor(Math.random() * (num + 1));
}

// 5.POINTER EVENTS

// Begin drawing when the pointer is pressed
grid.addEventListener('pointerdown', (e) => {
    lastBlock = document.elementFromPoint(e.clientX, e.clientY);
    mouseDown = true;
    paintBlock(lastBlock);
});

// Continue drawing while the pointer is held down and moved to another block
grid.addEventListener('pointermove', (e) => {
    if (mouseDown) {
        let currentBlock = document.elementFromPoint(e.clientX, e.clientY);
        if (currentBlock !== lastBlock) {
            lastBlock = currentBlock;;
            paintBlock(currentBlock);
        }
    }
});

// Stop drawing when the pointer is released anywhere in the document(even outside the grid)
document.addEventListener('pointerup', () => {
    mouseDown = false;
});

// 6.OPTION PANEL CONTROLS

// 6.1 Color Picker
color_picker.addEventListener('input', (e) => {
    default_color = color_picker.value;
});

// 6.2 Grid Size Slider
range_picker.addEventListener('input', (e) => {
    number = +e.target.value;
    range_number.textContent = `${number} X ${number}`;
    updateGrid(number);
});

// 6.3 Drawing Modes
color_btn.addEventListener('click', () => {
    color_btn.classList.add('on-click');
    rainbow_btn.classList.remove('on-click');
});

rainbow_btn.addEventListener('click', () => {
    color_btn.classList.remove('on-click');
    rainbow_btn.classList.add('on-click');
});

// 6.4 Clear Grid
clear_btn.addEventListener('click', () => {
    updateGrid(number);
});

// 6.5 Download Drawing
save_btn.addEventListener("click", () => {
    html2canvas(grid).then((canvas) => {
        // Convert the canvas to a base64 PNG URL
        const imageURL = canvas.toDataURL("image/png");

        // Create a temporary link to trigger the download
        const link = document.createElement("a");
        link.href = imageURL;
        link.download = "drawing.png";
        link.click();
    });
});

// 7.INITIALIZATION
updateGrid(number);

