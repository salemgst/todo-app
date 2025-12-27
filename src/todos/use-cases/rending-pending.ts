import { getTodos } from "../../store/todo.store";

let element: HTMLElement | null;

export const rendingPending = (elementId: string) => {
  if (!element) {
    element = document.querySelector<HTMLElement>(elementId);
  }

  if (!element) {
    throw new Error(`Element not found: ${element}`);
  }

  element.innerHTML = getTodos("pending").length.toString();
};
