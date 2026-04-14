import { AppState, Action, Task, HistoryEntry } from '@/types/task';
import { generateId, getDescendantIds } from '@/utils/taskHelpers';

export const initialState: AppState = {
  history: [
    {
      tasks: [],
      action: 'Initial state',
      timestamp: Date.now(),
    },
  ],
  currentIndex: 0,
};

/** Get the current tasks from state */
export function getCurrentTasks(state: AppState): Task[] {
  return state.history[state.currentIndex].tasks;
}

/** Push a new snapshot, truncating any future history (fork) */
function pushSnapshot(state: AppState, tasks: Task[], action: string): AppState {
  const newEntry: HistoryEntry = {
    tasks,
    action,
    timestamp: Date.now(),
  };

  // Truncate future history if we're not at the end
  const truncatedHistory = state.history.slice(0, state.currentIndex + 1);

  return {
    history: [...truncatedHistory, newEntry],
    currentIndex: truncatedHistory.length, // points to the new entry
  };
}

export function taskReducer(state: AppState, action: Action): AppState {
  const currentTasks = getCurrentTasks(state);

  switch (action.type) {
    case 'ADD_TASK': {
      const { title, description, parentId } = action.payload;
      const newTask: Task = {
        id: generateId(),
        title,
        description: description || '',
        status: 'todo',
        parentId: parentId || null,
        createdAt: Date.now(),
      };
      const newTasks = [...currentTasks, newTask];
      return pushSnapshot(state, newTasks, `Created "${title}"`);
    }

    case 'UPDATE_TASK': {
      const { id, updates } = action.payload;
      const task = currentTasks.find(t => t.id === id);
      if (!task) return state;

      // If marking as done, cascade to all descendants
      const descendantIds = updates.status === 'done'
        ? new Set(getDescendantIds(currentTasks, id))
        : new Set<string>();

      const newTasks = currentTasks.map(t => {
        if (t.id === id) return { ...t, ...updates };
        if (descendantIds.has(t.id)) return { ...t, status: 'done' as const };
        return t;
      });

      const changeDesc = updates.status === 'done' && descendantIds.size > 0
        ? `Completed "${task.title}" + ${descendantIds.size} subtask${descendantIds.size > 1 ? 's' : ''}`
        : updates.status
          ? `Updated "${task.title}" → ${updates.status}`
          : `Updated "${task.title}"`;

      return pushSnapshot(state, newTasks, changeDesc);
    }

    case 'DELETE_TASK': {
      const task = currentTasks.find(t => t.id === action.payload.id);
      if (!task) return state;

      // Cascade: collect all descendant IDs
      const descendantIds = getDescendantIds(currentTasks, task.id);
      const idsToRemove = new Set([task.id, ...descendantIds]);

      const newTasks = currentTasks.filter(t => !idsToRemove.has(t.id));
      const childCount = descendantIds.length;
      const actionLabel = childCount > 0
        ? `Deleted "${task.title}" + ${childCount} subtask${childCount > 1 ? 's' : ''}`
        : `Deleted "${task.title}"`;

      return pushSnapshot(state, newTasks, actionLabel);
    }

    case 'TIME_TRAVEL': {
      const { index } = action.payload;
      if (index < 0 || index >= state.history.length) return state;
      return { ...state, currentIndex: index };
    }

    case 'UNDO': {
      if (state.currentIndex <= 0) return state;
      return { ...state, currentIndex: state.currentIndex - 1 };
    }

    case 'REDO': {
      if (state.currentIndex >= state.history.length - 1) return state;
      return { ...state, currentIndex: state.currentIndex + 1 };
    }

    default:
      return state;
  }
}
