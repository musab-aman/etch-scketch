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

function creatGrid(size) {
  container.innerHTML = ""; 

  const cellSize = 960 / size; 

  for (let i = 0; i < size * size; i++) {
    const idiv = document.createElement("div");
    idiv.classList.add("divs");
    idiv.style.width = `${cellSize}px`;
    idiv.style.height = `${cellSize}px`;
    container.appendChild(idiv);
  }
}
