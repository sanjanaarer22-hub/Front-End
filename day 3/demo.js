let h1tag = document.getElementById("door-status");
console.log(h1tag);

function push() {
  h1tag.textContent = "Door is Open";
  h1tag.style.color = "green";
  console.log(h1tag);
  h1tag.style.backgroundColor = "yellow";
}

function pull() {
  h1tag.textContent = "Door is Closed";
}
