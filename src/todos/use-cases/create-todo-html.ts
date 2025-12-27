import type { Todo } from "../models/todo.model";

export const createTodoHTML = (todo: Todo) => {
  if (!todo) throw new Error("A TODO object is required");

  const html = `
   <li class="${todo.done ? "completed" : ""}" data-id=${todo.id} >
      <div class="view">
        <input class="toggle" type="checkbox" ${todo.done ? "checked" : ""}>
        <label>${todo.description}</label>
        <button class="destroy"></button>
      </div>
      <input class="edit" value="Create a TodoMVC template">
    </li>
  `;

  return html;
};
