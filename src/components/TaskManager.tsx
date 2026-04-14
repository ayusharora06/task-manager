'use client';

import TaskForm from './TaskForm';
import TaskList from './TaskList';
import TimeTravel from './TimeTravel';

export default function TaskManager() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Task Manager</h1>
      <TimeTravel />
      <TaskForm />
      <TaskList />
    </div>
  );
}
