'use client';

import { useState } from 'react';
import { Task, TaskStatus } from '@/types/task';
import { useTaskContext } from '@/context/TaskContext';
import { getChildren } from '@/utils/taskHelpers';

const STATUS_COLORS: Record<TaskStatus, string> = {
  'todo': 'bg-gray-100 text-gray-700',
  'in-progress': 'bg-yellow-100 text-yellow-800',
  'done': 'bg-green-100 text-green-800',
};

const STATUS_LABELS: Record<TaskStatus, string> = {
  'todo': 'To Do',
  'in-progress': 'In Progress',
  'done': 'Done',
};

export default function TaskItem({ task, allTasks, depth = 0 }: {
  task: Task;
  allTasks: Task[];
  depth?: number;
}) {
  const { dispatch } = useTaskContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const children = getChildren(allTasks, task.id);

  const handleStatusChange = (status: TaskStatus) => {
    dispatch({ type: 'UPDATE_TASK', payload: { id: task.id, updates: { status } } });
  };

  const handleSaveTitle = () => {
    if (editTitle.trim() && editTitle.trim() !== task.title) {
      dispatch({ type: 'UPDATE_TASK', payload: { id: task.id, updates: { title: editTitle.trim() } } });
    }
    setIsEditing(false);
  };

  const handleDelete = () => {
    dispatch({ type: 'DELETE_TASK', payload: { id: task.id } });
  };

  return (
    <div className={`${depth > 0 ? 'ml-6 border-l-2 border-gray-200 pl-4' : ''}`}>
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-3 mb-2 hover:shadow transition-shadow">
        <div className="flex items-center justify-between gap-2">
          <div className="flex-1 min-w-0">
            {isEditing ? (
              <input
                type="text"
                value={editTitle}
                onChange={e => setEditTitle(e.target.value)}
                onBlur={handleSaveTitle}
                onKeyDown={e => e.key === 'Enter' && handleSaveTitle()}
                className="border border-blue-300 rounded px-2 py-1 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                autoFocus
              />
            ) : (
              <h3
                className="font-medium text-gray-900 text-sm cursor-pointer hover:text-blue-600 truncate"
                onClick={() => { setEditTitle(task.title); setIsEditing(true); }}
                title="Click to edit"
              >
                {task.title}
              </h3>
            )}
            {task.description && (
              <p className="text-xs text-gray-500 mt-0.5 truncate">{task.description}</p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <select
              value={task.status}
              onChange={e => handleStatusChange(e.target.value as TaskStatus)}
              className={`text-xs rounded-full px-2 py-1 font-medium border-0 cursor-pointer ${STATUS_COLORS[task.status]}`}
            >
              {Object.entries(STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>

            <button
              onClick={handleDelete}
              className="text-red-400 hover:text-red-600 text-sm transition-colors"
              title={children.length > 0 ? `Delete + ${children.length} subtask(s)` : 'Delete'}
            >
              &times;
            </button>
          </div>
        </div>
      </div>

      {/* Render children recursively */}
      {children.map(child => (
        <TaskItem key={child.id} task={child} allTasks={allTasks} depth={depth + 1} />
      ))}
    </div>
  );
}
