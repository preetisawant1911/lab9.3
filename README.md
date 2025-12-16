# Task Manager – Lab 9.3

A simple React + TypeScript + Vite project that demonstrates task management features such as filtering, sorting, updating status, and deleting tasks.

---

## 📂 Project Structure

src/ ├── App.tsx ├── main.tsx ├── index.css ├── types/ │ └── index.ts └── components/ ├── TaskList/ │ └── TaskList.tsx ├── TaskItem/ │ └── TaskItem.tsx └── TaskFilter/ └── TaskFilter.ts

---

## 🚀 Features

- **Task List**: Displays all tasks with title, description, priority, due date, and status.
- **Task Item**: Each task can:
  - Cycle through statuses (`pending → in-progress → completed`).
  - Show priority with color coding.
  - Be deleted.
- **Task Filter**: Filter tasks by status and priority.
- **Sorting**: Sort tasks by due date (ascending/descending).
- **TypeScript Types**: Strong typing for tasks and props.

---

## 🛠️ Tech Stack

- **React 18**
- **TypeScript**
- **Vite**
- **CSS (inline styles)**

---

