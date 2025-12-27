import { Todo } from "../todos/models/todo.model";

export type Filter = "all" | "completed" | "pending";

type State = {
  todos: Todo[];
  filter: Filter;
};

export const state: State = {
  todos: [
    new Todo("Piedra 1"),
    new Todo("Piedra 2"),
    new Todo("Piedra 3"),
  ],
  filter: "all",
};

export const initStore = () => {
  console.log(state);
  loadStore();
  console.log("Store init 🥑");
};

export const loadStore = () => {
  let todos = null;

  todos = localStorage.getItem("todos");

  if (!todos) {
    todos = getTodos(getCurrentFilter()) as Todo[];
  } else {
    todos = JSON.parse(todos) as Todo[];
  }

  state.todos = todos;
};

export const saveStateToLocalStorage = () => {
  localStorage.setItem("todos", JSON.stringify(getTodos(getCurrentFilter())));
};

export const getTodos = (filter: Filter = "all"): Todo[] => {
  switch (filter) {
    case "all":
      return structuredClone(state.todos);

    case "completed":
      return state.todos.filter((todo) => todo.done);

    case "pending":
      return state.todos.filter((todo) => !todo.done);

    default:
      return state.todos;
  }
};

export const addTodo = (description: string) => {
  if (!description) {
    throw new Error("Descripcion vacia");
  }

  state.todos.push(new Todo(description));
  saveStateToLocalStorage();
};

export const toggle = (id: string) => {
  const todo = state.todos.find((todo) => todo.id === id);
  if (!todo) {
    throw new Error("Error no se encontro");
  }
  todo.done = !todo.done;

  saveStateToLocalStorage();
};

export const deleteTodo = (id: string) => {
  state.todos = state.todos.filter((todo) => todo.id !== id);
  saveStateToLocalStorage();
};

export const deleteCompleted = () => {
  state.todos = state.todos.filter((todo) => !todo.done);
  saveStateToLocalStorage();
};

export const setFilter = (newFilter: Filter) => {
  const validFilters: Filter[] = ["all", "completed", "pending"];

  if (!validFilters.includes(newFilter)) {
    throw new Error("Error filter");
  }

  state.filter = newFilter;

  saveStateToLocalStorage();
};

export const getCurrentFilter = () => {
  return state.filter;
};
