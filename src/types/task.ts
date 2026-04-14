export type TaskStatus = 'todo' | 'in-progress' | 'done';

export type Task = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  parentId: string | null;
  createdAt: number;
};

export type HistoryEntry = {
  tasks: Task[];
  action: string;
  timestamp: number;
};

export type AppState = {
  history: HistoryEntry[];
  currentIndex: number;
};

export type Action =
  | { type: 'ADD_TASK'; payload: { title: string; description?: string; parentId?: string | null } }
  | { type: 'UPDATE_TASK'; payload: { id: string; updates: Partial<Pick<Task, 'title' | 'description' | 'status'>> } }
  | { type: 'DELETE_TASK'; payload: { id: string } }
  | { type: 'TIME_TRAVEL'; payload: { index: number } }
  | { type: 'UNDO' }
  | { type: 'REDO' };
