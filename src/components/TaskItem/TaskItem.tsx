import React from 'react';
import type { TaskItemProps, TaskStatus } from '../../types';

const statusLabel: Record<TaskStatus, string> = {
  'pending': 'Pending',
  'in-progress': 'In Progress',
  'completed': 'Completed',
};

export const TaskItem: React.FC<TaskItemProps> = ({ task, onStatusChange, onDelete }) => {
  const colorByPriority: Record<typeof task.priority, string> = {
    low: '#3b82f6',     // blue
    medium: '#f59e0b',  // orange
    high: '#ef4444',    // red
  };

  const nextStatusOrder: TaskStatus[] = ['pending', 'in-progress', 'completed'];

  const handleCycleStatus = () => {
    const idx = nextStatusOrder.indexOf(task.status);
    const next = nextStatusOrder[(idx + 1) % nextStatusOrder.length];
    onStatusChange(task.id, next);
  };

  return (
    <div
      style={{
        border: '1px solid #e5e7eb',
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
        background: task.status === 'completed' ? '#f0fdf4' : '#ffffff',
      }}
    >
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p>
        <span style={{ color: colorByPriority[task.priority], fontWeight: 'bold' }}>
          Priority: {task.priority}
        </span>{' '}
        | Due: {task.dueDate}
      </p>

      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={handleCycleStatus}>
          {statusLabel[task.status]}
        </button>
        <button onClick={() => onDelete(task.id)} style={{ color: 'red' }}>
          Delete
        </button>
      </div>
    </div>
  );
};
