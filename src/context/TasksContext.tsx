import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { initialTasks } from '../data/tasks';
import type { Priority, Task } from '../data/tasks';

type NewTask = {
  title: string;
  notes: string;
  priority: Priority;
};

type TasksContextValue = {
  tasks: Task[];
  addTask: (input: NewTask) => void;
  deleteTask: (id: number) => void;
  toggleDone: (id: number) => void;
};

const TasksContext = createContext<TasksContextValue | null>(null);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  function addTask(input: NewTask) {
    setTasks((prev) => {
      const nextId = prev.length === 0 ? 1 : Math.max(...prev.map((t) => t.id)) + 1;
      const task: Task = { id: nextId, ...input, done: false };
      return [task, ...prev];
    });
  }

  function deleteTask(id: number) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function toggleDone(id: number) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  const value: TasksContextValue = { tasks, addTask, deleteTask, toggleDone };

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasks must be used inside TasksProvider');
  }
  return context;
}