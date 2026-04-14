'use client';

import { useTaskContext } from '@/context/TaskContext';
import { getRootTasks } from '@/utils/taskHelpers';
import TaskItem from './TaskItem';

export default function TaskList() {
  const { tasks } = useTaskContext();
  const rootTasks = getRootTasks(tasks);

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <p className="text-lg">No tasks yet</p>
        <p className="text-sm mt-1">Create your first task above</p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {rootTasks.map(task => (
        <TaskItem key={task.id} task={task} allTasks={tasks} />
      ))}
    </div>
  );
}
