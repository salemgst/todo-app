export class Todo {
  id = crypto.randomUUID();
  done = false;
  createdAt = new Date();
  constructor(public readonly description: string) {
  }
}
