// Div setup
let screenSmallestDimension = Math.min(window.innerHeight, window.innerWidth);

window.onresize = () => {
	screenSmallestDimension = Math.min(window.innerHeight, window.innerWidth);
	let canvassize = screenSmallestDimension * 0.9;
	container.style.width = "" + canvassize + canvasunit;
	container.style.height = "" + canvassize + canvasunit;
	resizeGrid(canvassize);
	console.log('resized');
};

let canvassize = screenSmallestDimension * 0.9;
let canvasunit = "px";
let container = document.querySelector(".container");
let gridSize = 16;

container.style.width = "" + canvassize + canvasunit;
container.style.height = "" + canvassize + canvasunit;

function generateGrid(gridSize) {
	container.innerHTML = "";
	let divCount = gridSize ** 2;
	let divWidth = canvassize / gridSize;
	let rgb = []
	for (let i = 0; i < divCount; i++) {
		red = Math.floor(Math.random() * 256);
		green = Math.floor(Math.random() * 256);
		blue = Math.floor(Math.random() * 256);
		let newDiv = document.createElement("div");
		newDiv.classList.add("divbox")
		newDiv.style.width = "" + divWidth + canvasunit;
		newDiv.style.height = "" + divWidth + canvasunit;
		newDiv.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`
		newDiv.style.opacity = "0";
		container.appendChild(newDiv);
	}
}

function resizeGrid(canvassize) {
	for (let i = 0; i < container.children.length; i++) {
		let child = container.children[i];
		let divWidth = canvassize / gridSize;
		child.style.width = "" + divWidth + canvasunit;
		child.style.height = "" + divWidth + canvasunit;
	}
}

container.addEventListener("mouseover", (event) => {
	cell = event.target
	if (!(event.target === container)) {
		if ((Number(cell.style.opacity)) < 1) {
			cell.style.opacity = String(0.1 + Number(cell.style.opacity));
		}
	}
})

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




generateGrid(gridSize);