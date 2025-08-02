const sizeRange = document.getElementById("sizeRange");
const rangevalue = document.getElementById("rangeValue");

sizeRange.addEventListener('input', () => {
    rangevalue.textContent = sizeRange.value;
} )
const container = document.querySelector(".container");
const btnCreate = document.querySelector(".btncreate") 
btnCreate.addEventListener("click", () => {
    creatGrid(sizeRange.value)
})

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

    idiv.addEventListener("mousedown", () => {
      idiv.style.backgroundColor = "#a0c4ff";
    });

    idiv.addEventListener("mouseover", () => {
      if (isDrawing) {
        idiv.style.backgroundColor = "#a0c4ff";
      }
    });

    container.appendChild(idiv);
  }
}

creatGrid(16); 
