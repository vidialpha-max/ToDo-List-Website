const input = document.getElementById("todo-input") as HTMLInputElement;
const addBtn = document.getElementById("add-btn") as HTMLButtonElement;
const clearBtn = document.getElementById("clear-btn") as HTMLButtonElement;
const list = document.getElementById("todo-list") as HTMLUListElement;

let todos: string[] = [];

function render() {
  list.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${todo}
      <button data-index="${index}">Hapus</button>
    `;
    list.appendChild(li);
  });
}

addBtn.addEventListener("click", () => {
  const value = input.value.trim();

  if (!value) {
    alert("Input tidak boleh kosong!");
    return;
  }

  todos.push(value);
  input.value = "";
  render();
});

list.addEventListener("click", (e) => {
  const target = e.target as HTMLElement;

  if (target.tagName === "BUTTON") {
    const index = Number(target.dataset.index);
    todos.splice(index, 1);
    render();
  }
});

clearBtn.addEventListener("click", () => {
  todos = [];
  render();
});
