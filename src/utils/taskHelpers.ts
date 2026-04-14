import { Task } from '@/types/task';

/** Get all descendant IDs of a task (children, grandchildren, etc.) */
export function getDescendantIds(tasks: Task[], parentId: string): string[] {
  const ids: string[] = [];
  const children = tasks.filter(t => t.parentId === parentId);
  for (const child of children) {
    ids.push(child.id);
    ids.push(...getDescendantIds(tasks, child.id));
  }
  return ids;
}

/** Get direct children of a task */
export function getChildren(tasks: Task[], parentId: string): Task[] {
  return tasks.filter(t => t.parentId === parentId);
}

/** Get root-level tasks (no parent) */
export function getRootTasks(tasks: Task[]): Task[] {
  return tasks.filter(t => t.parentId === null);
}

/** Generate a simple unique ID */
export function generateId(): string {
  return crypto.randomUUID();
}
