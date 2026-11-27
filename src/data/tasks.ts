export type Priority = 'low' | 'medium' | 'high';

export type Task = {
  id: number;
  title: string;
  notes: string;
  priority: Priority;
  done: boolean;
};

export const initialTasks: Task[] = [
  {
    id: 1,
    title: 'Finish the SIS 3 task manager',
    notes: 'Publish to GitHub Pages and submit the repository URL in Teams.',
    priority: 'high',
    done: false,
  },
  {
    id: 2,
    title: 'Revise for the database quiz',
    notes: 'Joins, GROUP BY and the practice questions from the slides.',
    priority: 'medium',
    done: false,
  },
  {
    id: 3,
    title: 'Buy a birthday gift for Aruzhan',
    notes: '',
    priority: 'low',
    done: true,
  },
];