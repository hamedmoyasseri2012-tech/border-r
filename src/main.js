import "./style.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

const btnEl = document.getElementById("btn");
const inputEl = document.getElementById("range");
// const codeEl = document.getElementById("csscode");
const radiusEl = document.getElementById("radius");
const boxEl = document.getElementById("box");
const generateEl = document.getElementById("Css");

// let copyText = "";

inputEl.addEventListener("input", (event) => {
  boxEl.style.borderRadius = event.target.value + "px";
  generateEl.innerHTML = "border-radius: " + event.target.value + "px";
  //   copyText = "border-radius: " + event.target.value + "px";
});

btnEl.addEventListener("click", (Event) => {
  navigator.clipboard.writeText(generateEl.textContent);
});
