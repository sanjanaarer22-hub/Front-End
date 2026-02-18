let value = document.getElementById("counter-value-id");
console.log(value);

let count = 0;
function increment() {
  count= count + 1;
  value.textContent = count;
}
function decrement() {
  count= count - 1;
  value.textContent = count;
}
function reset() {
  count= 0;
  value.textContent = count;
}