import type { Todo } from "../models/todo.model";
import { createTodoHTML } from "./create-todo-html";

let documentTodoList: HTMLUListElement | null;

export const renderTodos = (elementId: string, todos: Todo[] = []) => {
  if (!documentTodoList) {
    documentTodoList = document.querySelector(elementId);
  }

  if (!documentTodoList) {
    throw new Error("No existe esa etiqueta de ul");
  }

  documentTodoList.innerHTML = "";

  let todoList = "";

  for (const todo of todos) {
    const template = createTodoHTML(todo);
    todoList += template;
  }

  documentTodoList.innerHTML += todoList;
};
