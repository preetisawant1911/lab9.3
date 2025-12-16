import React, { useState } from 'react';
import type { Task, TaskStatus } from './types';
import { TaskList } from './components/TaskList/TaskList';

const initialTasks: Task[] = [
  {
    id: 't1',
    title: 'Task 1',
    description: 'Description 1',
    status: 'pending',
    priority: 'low',
    dueDate: '2023-12-31',
  },
  {
    id: 't2',
    title: 'Task 2',
    description: 'Description 2',
    status: 'in-progress',
    priority: 'medium',
    dueDate: '2024-01-01',
  },
  {
    id: 't3',
    title: 'Task 3',
    description: 'Description 3',
    status: 'completed',
    priority: 'high',
    dueDate: '2024-01-02',
  },
];

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  // ✅ Update task status
  const onStatusChange = (taskId: string, newStatus: TaskStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
  };

  // ✅ Delete task
  const onDelete = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Lab 3 – Task Manager</h1>
      <TaskList tasks={tasks} onStatusChange={onStatusChange} onDelete={onDelete} />
    </div>
  );
}

export default App;
