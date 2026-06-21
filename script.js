let todos = [];

function addTodo() {
  const input = document.getElementById("todoInput");
  const text = input.value.trim();

  if (text === "") {
    alert("請先輸入待辦事項！");
    return;
  }

  todos.push({
    text: text,
    done: false
  });

  input.value = "";
  renderTodos();
}

function renderTodos() {
  const list = document.getElementById("todoList");
  list.innerHTML = "";

  todos.forEach(function(todo, index) {
    const li = document.createElement("li");

    if (todo.done) {
      li.classList.add("done");
    }

    li.innerHTML = `
      <span>${todo.text}</span>
      <div class="actions">
        <button class="done-btn" onclick="toggleTodo(${index})">完成</button>
        <button class="delete-btn" onclick="deleteTodo(${index})">刪除</button>
      </div>
    `;

    list.appendChild(li);
  });

  document.getElementById("count").textContent =
    "目前共有 " + todos.length + " 個待辦事項";
}

function toggleTodo(index) {
  todos[index].done = !todos[index].done;
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

function clearAll() {
  todos = [];
  renderTodos();
}