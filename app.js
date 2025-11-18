let counterx = document.getElementById("counter-value");
let counter = 0;       
function updCounter() {
  counterx.textContent = counter;
}
document.getElementById("btn-increase").addEventListener("click", () => {
  counter += 1;
  updCounter();
});

document.getElementById("btn-decrease").addEventListener("click", () => {
  counter -= 1;
  updCounter();
});

document.getElementById("btn-increase5").addEventListener("click", () => {
  counter += 5;
  updCounter();
});

document.getElementById("btn-decrease5").addEventListener("click", () => {
  counter -= 5;
  updCounter();
});
