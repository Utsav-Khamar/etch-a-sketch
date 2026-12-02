let grid = document.querySelector('.grid');
let color_picker = document.querySelector('#color-select');
let range_picker = document.querySelector('#range-select');
let range_number = document.querySelector('.range-display')
let color_btn = document.querySelector('.color-mode');
let rainbow_btn = document.querySelector('.rainbow-mode');
let clear_btn = document.querySelector('.clear-btn');
let save_btn = document.querySelector('.save-btn');

// default selection of black color & color-mode option
color_btn.classList.add("on-click");

let default_color = color_picker.value;
color_picker.addEventListener('input', (e) => {
    default_color = color_picker.value;
})

let number = +range_picker.value;
range_picker.addEventListener('input', (e) => {
    number = +e.target.value;
    range_number.textContent = `${number} X ${number}`;
    updateGrid(number);
});

clear_btn.addEventListener('click', () => {
    updateGrid(number);
})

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

let mouseDown = false;
let lastBlock = null;

grid.addEventListener('pointerdown', (e) => {
    lastBlock = document.elementFromPoint(e.clientX, e.clientY);
    mouseDown = true;
    mouseMove(lastBlock);
})

grid.addEventListener('pointermove', (e) => {
    if (mouseDown) {
        let currentBlock = document.elementFromPoint(e.clientX, e.clientY);
        if (currentBlock !== lastBlock) {
            lastBlock = currentBlock;;
            mouseMove(currentBlock);
        }
    }
});

document.addEventListener('pointerup', () => {
    mouseDown = false;
})

function mouseMove(block) {

    if (block && block.classList.contains('col')) {
        if (color_btn.classList.contains("on-click")) {
            block.style.backgroundColor = default_color;
            block.style.borderRight = `1px solid ${default_color}`;
            block.style.borderBottom = `1px solid ${default_color}`
        }
        else {
            let color = `rgb(${random(255)},${random(255)},${random(255)})`;
            block.style.backgroundColor = color;
            block.style.borderRight = `1px solid ${color}`;
            block.style.borderBottom = `1px solid ${color}`;
        }
    }
}

function random(num) {
    return Math.floor(Math.random() * (num + 1));
}

color_btn.addEventListener('click', () => {
    color_btn.classList.add('on-click');
    rainbow_btn.classList.remove('on-click');
})

rainbow_btn.addEventListener('click', () => {
    color_btn.classList.remove('on-click');
    rainbow_btn.classList.add('on-click');
})
updateGrid(number);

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