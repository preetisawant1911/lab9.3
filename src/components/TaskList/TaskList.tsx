import React, { useMemo, useState } from 'react';
import type { TaskListProps, Task } from '../../types';
import { TaskItem } from '../TaskItem/TaskItem';
import { TaskFilter } from '../TaskFilter/TaskFilter';

export const TaskList: React.FC<TaskListProps> = ({ tasks, onStatusChange, onDelete }) => {
  const [filters, setFilters] = useState<{ status?: Task['status']; priority?: Task['priority'] }>({});

  const filtered = useMemo(() => {
    return tasks
      .filter((t) => (filters.status ? t.status === filters.status : true))
      .filter((t) => (filters.priority ? t.priority === filters.priority : true));
  }, [tasks, filters]);

  const [sortAsc, setSortAsc] = useState(true);
  const sorted = useMemo(() => {
    const parseDate = (d: string) => new Date(d).getTime();
    const copy = [...filtered];
    copy.sort((a, b) =>
      sortAsc ? parseDate(a.dueDate) - parseDate(b.dueDate) : parseDate(b.dueDate) - parseDate(a.dueDate)
    );
    return copy;
  }, [filtered, sortAsc]);

  return (
    <div>
      <TaskFilter onFilterChange={(f) => setFilters(f)} />
      <div style={{ marginBottom: 12 }}>
        <button
          onClick={() => setSortAsc((s) => !s)}
          style={{
            padding: '6px 10px',
            borderRadius: 6,
            border: '1px solid #d1d5db',
            background: '#f9fafb',
            cursor: 'pointer',
          }}
        >
          Sort by due date ({sortAsc ? 'Asc' : 'Desc'})
        </button>
      </div>

      {sorted.length === 0 ? (
        <p style={{ color: '#6b7280' }}>No tasks match the current filters.</p>
      ) : (
        sorted.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onStatusChange={onStatusChange}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
};
