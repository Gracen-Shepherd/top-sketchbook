// Div setup
let screensize = 1000
let screenunit = "px"
let container = document.querySelector(".container");
let gridSize = 16;

container.style.width = "" + screensize + screenunit;
container.style.height = "" + screensize + screenunit;

function generateGrid(gridSize) {
	container.innerHTML = "";
	let divCount = gridSize ** 2;
	let divWidth = screensize / gridSize;
	let rgb = []
	for (let i = 0; i < divCount; i++) {
		red = Math.floor(Math.random() * 256);
		green = Math.floor(Math.random() * 256);
		blue = Math.floor(Math.random() * 256);
		let newDiv = document.createElement("div");
		newDiv.classList.add("divbox")
		newDiv.style.width = "" + divWidth + screenunit;
		newDiv.style.height = "" + divWidth + screenunit;
		newDiv.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`
		newDiv.style.opacity = "0";
		container.appendChild(newDiv);
	}
}


const incrementButton = document.querySelector("#increment");
incrementButton.addEventListener("click", () => {
	if (gridSize < 100) {
		gridSize++;
		generateGrid(gridSize);
	}
})

const decrementButton = document.querySelector("#decrement");
decrementButton.addEventListener("click", () => {
	if (gridSize > 1) {
		gridSize--;
		generateGrid(gridSize);
	}
})

const setButton = document.querySelector("#set")
setButton.addEventListener("click", () => {
	newSize = Number(prompt("New grid size? 1-100"));
	if (0 < newSize && newSize < 101) {
		if (Number.isInteger(newSize)) {
			gridSize = newSize;
			generateGrid(gridSize);
		}
	}
})

container.addEventListener("mouseover", (event) => {
	cell = event.target
	if (!(event.target === container)) {
		if ((Number(cell.style.opacity)) < 1) {
			cell.style.opacity = String(0.1 + Number(cell.style.opacity));
		}
	}
})



generateGrid(gridSize);