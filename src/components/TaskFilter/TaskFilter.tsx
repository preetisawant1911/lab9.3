import React, { useState } from 'react';
import type { TaskFilterProps, TaskStatus } from '../../types';

export const TaskFilter: React.FC<TaskFilterProps> = ({ onFilterChange }) => {
  const [status, setStatus] = useState<TaskStatus | undefined>(undefined);
  const [priority, setPriority] = useState<'low' | 'medium' | 'high' | undefined>(undefined);

  const handleApply = () => {
    onFilterChange({ status, priority });
  };

  return (
    <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
      <div>
        <label>Status</label>
        <select
          value={status ?? ''}
          onChange={(e) => setStatus((e.target.value || undefined) as TaskStatus | undefined)}
        >
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div>
        <label>Priority</label>
        <select
          value={priority ?? ''}
          onChange={(e) =>
            setPriority((e.target.value || undefined) as 'low' | 'medium' | 'high' | undefined)
          }
        >
          <option value="">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <button onClick={handleApply}>Apply</button>
    </div>
  );
};
