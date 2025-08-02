const sizeRange = document.getElementById("sizeRange");
const rangevalue = document.getElementById("rangeValue");

sizeRange.addEventListener('input', () => {
    rangevalue.textContent = sizeRange.value;
} )
const container = document.querySelector(".container");
const btnCreate = document.querySelector(".btncreate") 
btnCreate.addEventListener("click", () => {
    creatGrid(sizeRange.value);
})
 
const theColor = document.querySelector(".color");
let selectedColor = "#000000ff"; // Initial color

theColor.addEventListener("input", (event) => {
  selectedColor = event.target.value;
});

let isDrawing = false;

document.body.addEventListener("mousedown", () => isDrawing = true);
document.body.addEventListener("mouseup", () => isDrawing = false);

function creatGrid(size) {
  container.innerHTML = "";
  const cellSize = 500 / size;

  for (let i = 0; i < size * size; i++) {
    const idiv = document.createElement("div");
    idiv.classList.add("divs");
    idiv.style.width = `${cellSize}px`;
    idiv.style.height = `${cellSize}px`;

    idiv
    idiv.addEventListener("mousedown", () => {
      idiv.style.backgroundColor = selectedColor;
    });

    idiv.addEventListener("mouseover", () => {
      if (isDrawing) {
        idiv.style.backgroundColor = selectedColor;
      }
    });

    container.appendChild(idiv);
  }

}
const btnreset = document.querySelector(".btnreset");
btnreset.addEventListener("click", () => {
  creatGrid(sizeRange.value);
})

creatGrid(16); 
