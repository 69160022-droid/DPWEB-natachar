const list = document.getElementById("ft_list");
const newBtn = document.getElementById("new-btn");
const COOKIE_NAME = "todos";

// ---------- cookie ----------
function saveTodos() {
  const items = [];
  const nodes = list.getElementsByClassName("todo");
  // เก็บตามลำดับบนลงล่าง
  for (let i = 0; i < nodes.length; i++) {
    items.push(nodes[i].textContent);
  }
  const value = encodeURIComponent(JSON.stringify(items));
  document.cookie = COOKIE_NAME + "=" + value + "; max-age=31536000; path=/";
}

function loadTodos() {
  const cookies = document.cookie.split("; ");
  for (let i = 0; i < cookies.length; i++) {
    const parts = cookies[i].split("=");
    if (parts[0] === COOKIE_NAME) {
      try {
        const items = JSON.parse(decodeURIComponent(parts[1]));
        // วนจากท้ายไปหน้า เพื่อให้ลำดับบนสุดเหมือนเดิม
        for (let j = items.length - 1; j >= 0; j--) {
          addTodo(items[j], false);
        }
      } catch (e) {
        // cookie เสีย ให้ถือว่าลิสต์ว่าง
      }
    }
  }
}

// ---------- DOM ----------
function addTodo(text, save) {
  const div = document.createElement("div");
  div.className = "todo";
  div.textContent = text;

  div.addEventListener("click", function () {
    if (confirm("Do you want to remove this to-do?")) {
      list.removeChild(div);
      saveTodos();
    }
  });

  // ใส่ไว้บนสุดของลิสต์
  list.insertBefore(div, list.firstChild);

  if (save) {
    saveTodos();
  }
}

newBtn.addEventListener("click", function () {
  const text = prompt("Enter a new TO DO:");
  if (text !== null && text.trim() !== "") {
    addTodo(text.trim(), true);
  }
});

loadTodos();

