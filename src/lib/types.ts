
export type Priority = 'low' | 'medium' | 'high';
export type Status = 'todo' | 'in-progress' | 'completed';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
  estimatedMinutes?: number;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: Status;
  priority: Priority;
  dueDate: string;
  createdAt: string;
  subtasks: Subtask[];
  category?: string;
}

export interface UserStats {
  totalTasks: number;
  completedTasks: number;
  productivityStreak: number;
  completionRate: number;
}
