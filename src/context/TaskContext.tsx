'use client';

import { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, Action, Task } from '@/types/task';
import { taskReducer, initialState, getCurrentTasks } from '@/reducers/taskReducer';

type TaskContextType = {
  state: AppState;
  tasks: Task[];
  dispatch: React.Dispatch<Action>;
  canUndo: boolean;
  canRedo: boolean;
};

const TaskContext = createContext<TaskContextType | null>(null);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);
  const tasks = getCurrentTasks(state);
  const canUndo = state.currentIndex > 0;
  const canRedo = state.currentIndex < state.history.length - 1;

  return (
    <TaskContext.Provider value={{ state, tasks, dispatch, canUndo, canRedo }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
}
