import "./index.css";
// import { App } from "./todos/app";
import html from "./todos/app.html?raw";
import {
  addTodo,
  deleteCompleted,
  deleteTodo,
  getCurrentFilter,
  getTodos,
  initStore,
  setFilter,
  toggle,
} from "./store/todo.store";
import { renderTodos } from "./todos/use-cases/render-todos";
import { rendingPending } from "./todos/use-cases/rending-pending";

initStore();

const App = () => {
  const displayTodos = () => {
    renderTodos(".todo-list", getTodos(getCurrentFilter()));
    updatePendingCount();
  };

  const updatePendingCount = () => {
    rendingPending("#pending-count");
  };

  (() => {
    const rootEl = document.querySelector("#root");
    if (rootEl) {
      rootEl.innerHTML = html;
    }

    displayTodos();
  })();

  const newDescriptionInput = document.querySelector<HTMLInputElement>(
    "#new-todo-input",
  );
  const toodListUL = document.querySelector<HTMLUListElement>(".todo-list");
  const clearCompletedButton = document.querySelector<HTMLButtonElement>(
    ".clear-completed",
  );
  const filterOptionsUL = document.querySelector<HTMLAnchorElement>(
    ".filters",
  );

  if (!newDescriptionInput || !toodListUL) {
    throw new Error("Esto no es valido");
  }

  newDescriptionInput.addEventListener("keyup", (e) => {
    const target = e.target as HTMLInputElement;

    if (e.key !== "Enter") return;

    const newItem = target.value;

    if (newItem.trim().length === 0) return;

    addTodo(newItem);
    displayTodos();

    newDescriptionInput.value = "";
  });

  // toggle
  toodListUL.addEventListener("click", (e) => {
    const element = e.target as HTMLElement;

    const li = element.closest("li");
    if (!li) throw new Error("No hay li");

    const todoId = li.dataset.id;
    if (!todoId) throw new Error("no exsite ese dataset id");

    toggle(todoId);
    displayTodos();
  });

  // deletetodo
  toodListUL.addEventListener("click", (e) => {
    const element = e.target as HTMLElement;

    const li = element.closest("li");
    if (!li) throw new Error("No hay li");

    const todoId = li.dataset.id;
    if (!todoId) throw new Error("no exsite ese dataset id");

    if (element instanceof HTMLButtonElement) {
      deleteTodo(todoId);
    }
    displayTodos();
  });

  // clear
  clearCompletedButton?.addEventListener("click", () => {
    deleteCompleted();

    displayTodos();
  });

  filterOptionsUL?.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;

    if (!(target instanceof HTMLAnchorElement)) return;

    const hash = new URL(target.href).hash;

    if (hash === "#/") {
      setFilter("all");
    } else if (hash === "#/completed") {
      setFilter("completed");
    } else if (hash === "#/active") {
      setFilter("pending");
    }

    displayTodos();
  });
};

App();
