let count = 0;

const counter = document.getElementById("counter");
const plusBtn = document.getElementById("plus");
const minusBtn = document.getElementById("minus");
const resetBtn = document.getElementById("reset");

function updateCounter() {
  counter.textContent = count;

  if (count === 0) {
    counter.style.color = "gray";
  } else if (count > 0) {
    counter.style.color = "green";
  } else {
    counter.style.color = "red";
  }
}

plusBtn.onclick = function () {
  count++;
  updateCounter();
};

minusBtn.onclick = function () {
  count--;
  updateCounter();
};

resetBtn.onclick = function () {
  count = 0;
  updateCounter();
};
