const form = document.getElementById("calc-form");

function isPositiveInteger(str) {
  return /^\d+$/.test(str.trim());
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const leftStr = document.getElementById("left").value;
  const rightStr = document.getElementById("right").value;
  const op = document.getElementById("operator").value;

  if (!isPositiveInteger(leftStr) || !isPositiveInteger(rightStr)) {
    alert("Error :(");
    return;
  }

  const left = parseInt(leftStr, 10);
  const right = parseInt(rightStr, 10);

  if ((op === "/" || op === "%") && right === 0) {
    alert("It's over 9000!");
    return;
  }

  let result;
  switch (op) {
    case "+": result = left + right; break;
    case "-": result = left - right; break;
    case "*": result = left * right; break;
    case "/": result = left / right; break;
    case "%": result = left % right; break;
  }

  console.log(result);
  alert(result);
});

setInterval(function () {
  alert("Please, use me...");
}, 30000);

