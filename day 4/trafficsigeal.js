let redLight = document.getElementById("red-light-id");
console.log(redLight);
let yellowLight = document.getElementById("yellow-light-id");

let greenLight = document.getElementById("green-light-id");

function stop() {
  redLight.style.backgroundColor = "red";
  console.log(redLight);
  yellowLight.style.backgroundColor = "#fff";
  greenLight.style.backgroundColor = "#fff";
}

function ready() {
  redLight.style.backgroundColor = "#fff";

  yellowLight.style.backgroundColor = "yellow";
  console.log(yellowLight);
  greenLight.style.backgroundColor = "#fff";
}
function go() {
  redLight.style.backgroundColor = "#fff";

  yellowLight.style.backgroundColor = "#fff";

  greenLight.style.backgroundColor = "green";
  console.log(greenLight);
}
